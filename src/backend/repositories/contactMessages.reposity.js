import 'server-only';

import { Op } from 'sequelize';
import ContactMessage from '../models/contactMessages.model';
import { baseRepository } from './baseRepository';

class ContactMessagesRepository extends baseRepository(ContactMessage) {
	// Más recientes primero. `statuses` y `reason` filtran si vienen.
	static async findAll({ statuses, reason } = {}) {
		const where = {};
		if (statuses) where.status = statuses;
		if (reason) where.reason = reason;

		return await ContactMessage.findAll({
			where,
			order: [['createdAt', 'DESC']],
			raw: true,
		});
	}

	static async countByEmailSince(email, since) {
		return await ContactMessage.count({
			where: { email, createdAt: { [Op.gte]: since } },
		});
	}

	// { new: n, read: n, archived: n } (los estados sin mensajes no aparecen)
	static async countByStatus() {
		const rows = await ContactMessage.findAll({
			attributes: ['status', [ContactMessage.sequelize.fn('COUNT', '*'), 'count']],
			group: ['status'],
			raw: true,
		});
		return Object.fromEntries(rows.map((row) => [row.status, Number(row.count)]));
	}
}

export default ContactMessagesRepository;
