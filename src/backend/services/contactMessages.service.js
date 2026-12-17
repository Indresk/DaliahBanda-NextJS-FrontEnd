import 'server-only';

import { CONTACT, CONTACT_STATUS } from '../../shared/constants';
import { ERROR_CODES } from '../../shared/errors/error.codes';
import { contactMessageSchema, contactStatusSchema, idSchema } from '../../shared/schemas';
import AppError from '../errors/app.error';
import ContactMessagesRepository from '../repositories/contactMessages.reposity';
import successResponseWrapper from '../utils/successResponseWrapper';
import { parseOrThrow } from '../utils/validate';

const SENT_MESSAGE = '¡Gracias! Recibimos tu mensaje y te responderemos pronto.';

// Bandejas del dashboard: la principal muestra nuevos y leídos; los archivados van aparte
export const CONTACT_INBOXES = Object.freeze({
	inbox: [CONTACT_STATUS.NEW, CONTACT_STATUS.READ],
	archived: [CONTACT_STATUS.ARCHIVED],
});

class ContactMessagesService {
	// Formulario público. Si el campo trampa viene lleno es un bot: se responde como si se hubiera
	// enviado (así no aprende a esquivarlo) pero no se guarda nada.
	static async send(input) {
		if (input?.[CONTACT.HONEYPOT_FIELD]) return successResponseWrapper(null, SENT_MESSAGE);

		const data = parseOrThrow(contactMessageSchema, input);

		const since = new Date(Date.now() - CONTACT.RATE_WINDOW_MS);
		const recent = await ContactMessagesRepository.countByEmailSince(data.email, since);
		if (recent >= CONTACT.RATE_LIMIT) throw new AppError(ERROR_CODES.CONTACT_RATE_LIMITED);

		await ContactMessagesRepository.create(data);
		return successResponseWrapper(null, SENT_MESSAGE);
	}

	//  inbox   clave de CONTACT_INBOXES (por defecto la bandeja principal)
	//  reason  motivo para filtrar, o null
	static async findAll({ inbox = 'inbox', reason = null } = {}) {
		return await ContactMessagesRepository.findAll({
			statuses: CONTACT_INBOXES[inbox] ?? CONTACT_INBOXES.inbox,
			reason,
		});
	}

	static async countUnread() {
		const counts = await ContactMessagesRepository.countByStatus();
		return counts[CONTACT_STATUS.NEW] ?? 0;
	}

	static async countByStatus() {
		return await ContactMessagesRepository.countByStatus();
	}

	// Marca leído / no leído / archivado. `readAt` guarda la primera vez que se leyó.
	static async setStatus(rawId, rawStatus) {
		const id = parseOrThrow(idSchema, rawId);
		const status = parseOrThrow(contactStatusSchema, rawStatus);

		const current = await ContactMessagesRepository.findById(id);
		if (!current) throw new AppError(ERROR_CODES.CONTACT_MESSAGE_NOT_FOUND);

		const readAt =
			status === CONTACT_STATUS.NEW ? null : (current.readAt ?? new Date());
		await ContactMessagesRepository.update(id, { status, readAt });

		return successResponseWrapper({ id, status }, 'Mensaje actualizado');
	}

	static async delete(rawId) {
		const id = parseOrThrow(idSchema, rawId);
		const deleted = await ContactMessagesRepository.delete(id);
		if (!deleted) throw new AppError(ERROR_CODES.CONTACT_MESSAGE_NOT_FOUND);

		return successResponseWrapper({ id }, 'Mensaje eliminado');
	}
}

export default ContactMessagesService;
