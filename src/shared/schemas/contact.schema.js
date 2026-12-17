import { z } from 'zod';
import { CONTACT, CONTACT_REASONS, CONTACT_STATUS } from '../constants';
import { emailSchema } from './common.schema.js';

export const contactMessageSchema = z.object({
	name: z
		.string({ error: 'Escribe tu nombre.' })
		.trim()
		.min(1, { error: 'Escribe tu nombre.' })
		.max(CONTACT.NAME_MAX, { error: `El nombre admite hasta ${CONTACT.NAME_MAX} caracteres.` }),
	email: emailSchema,
	reason: z.enum(Object.values(CONTACT_REASONS), { error: 'Elige un motivo.' }),
	message: z
		.string({ error: 'Escribe tu mensaje.' })
		.trim()
		.min(CONTACT.MESSAGE_MIN, {
			error: `El mensaje debe tener al menos ${CONTACT.MESSAGE_MIN} caracteres.`,
		})
		.max(CONTACT.MESSAGE_MAX, {
			error: `El mensaje admite hasta ${CONTACT.MESSAGE_MAX} caracteres.`,
		}),
});

export const contactStatusSchema = z.enum(Object.values(CONTACT_STATUS), {
	error: 'Estado inválido.',
});
