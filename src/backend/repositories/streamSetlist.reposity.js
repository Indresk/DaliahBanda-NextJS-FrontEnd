import 'server-only';

import { ERROR_CODES } from '../../shared/errors/error.codes';
import { Album, Song } from '../models/music.model';
import { StreamSetlist, StreamSetlistItem } from '../models/streamSetlist.model';
import { translatePgError } from '../utils/pgErrors';
import { BY_DISPLAY_ORDER } from './baseRepository';

const ROW_ID = 1;
const errorRules = { foreignKey: ERROR_CODES.SETLIST_ITEM_NOT_FOUND };

// La canción con su álbum (para la ruta /discografia/<álbum>/<canción>) y el álbum, con su
// estado `active`: el servicio decide qué es público. Son pocas filas (máx. STREAM.SETLIST_MAX_ITEMS).
const ITEM_INCLUDES = [
	{
		model: Song,
		as: 'song',
		attributes: ['id', 'slug', 'title', 'active'],
		include: [{ model: Album, as: 'album', attributes: ['id', 'slug', 'title', 'active'] }],
	},
	{ model: Album, as: 'album', attributes: ['id', 'slug', 'title', 'type', 'active'] },
];

class StreamSetlistRepository {
	// { intro, items } o null si nunca se guardó; cada elemento trae su canción o su álbum
	static async get() {
		const [setlist, items] = await Promise.all([
			StreamSetlist.findByPk(ROW_ID, { attributes: ['intro'], raw: true }),
			StreamSetlistItem.findAll({
				attributes: ['id', 'songId', 'albumId', 'displayOrder'],
				include: ITEM_INCLUDES,
				order: BY_DISPLAY_ORDER,
			}),
		]);
		if (!setlist && items.length === 0) return null;

		return { intro: setlist?.intro ?? null, items: items.map((item) => item.toJSON()) };
	}

	// Reemplaza el repertorio completo (texto + elementos en orden) en la transacción recibida
	static async replace({ intro, items }, { transaction }) {
		try {
			await StreamSetlist.upsert({ id: ROW_ID, intro }, { transaction });
			await StreamSetlistItem.destroy({ where: {}, transaction });
			await StreamSetlistItem.bulkCreate(
				items.map((item, index) => ({
					songId: item.songId ?? null,
					albumId: item.albumId ?? null,
					displayOrder: index,
				})),
				{ transaction },
			);
		} catch (error) {
			throw translatePgError(error, errorRules);
		}
	}
}

export default StreamSetlistRepository;
