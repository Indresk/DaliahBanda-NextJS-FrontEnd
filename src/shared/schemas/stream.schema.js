import { z } from 'zod';
import { SETLIST_ITEM_TYPES, STREAM } from '../constants';
import { idSchema, jsonField } from './common.schema';

const setlistItemSchema = z.object({
	type: z.enum(Object.values(SETLIST_ITEM_TYPES), { error: 'Elemento del repertorio inválido.' }),
	id: idSchema,
});

// Repertorio del próximo ensayo. El formulario envía los elementos, en orden, como JSON
export const streamSetlistSchema = z.object({
	intro: z
		.string({ error: 'El texto es obligatorio.' })
		.trim()
		.min(1, { error: 'El texto es obligatorio.' })
		.max(STREAM.SETLIST_INTRO_MAX, { error: `Admite hasta ${STREAM.SETLIST_INTRO_MAX} caracteres.` }),
	items: jsonField(
		z
			.array(setlistItemSchema, { error: 'Repertorio inválido.' })
			.max(STREAM.SETLIST_MAX_ITEMS, { error: `Máximo ${STREAM.SETLIST_MAX_ITEMS} elementos.` })
			.refine(
				(items) => new Set(items.map((item) => `${item.type}:${item.id}`)).size === items.length,
				{ error: 'Hay elementos repetidos en el repertorio.' },
			),
	),
});
