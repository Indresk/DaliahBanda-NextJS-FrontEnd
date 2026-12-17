import 'server-only';

import { SETLIST_ITEM_TYPES, STREAM } from '../../shared/constants';
import { streamSetlistSchema } from '../../shared/schemas';
import { albumPath, songPath } from '../../shared/utils/music';
import AlbumsRepository from '../repositories/albums.reposity';
import StreamSetlistRepository from '../repositories/streamSetlist.reposity';
import successResponseWrapper from '../utils/successResponseWrapper';
import { withTransaction } from '../utils/transaction';
import { parseOrThrow } from '../utils/validate';

const { SONG, ALBUM } = SETLIST_ITEM_TYPES;

// Fila de la base → { type, id, song?, album? } (la canción trae su álbum)
function toItem(row) {
	return row.songId
		? { type: SONG, id: row.songId, song: row.song, album: row.song?.album }
		: { type: ALBUM, id: row.albumId, album: row.album };
}

const isPublic = (item) =>
	item.type === SONG
		? Boolean(item.song?.active && item.album?.active)
		: Boolean(item.album?.active);

class StreamSetlistService {
	// Sitio público (/en-vivo): el texto y solo lo publicado, cada uno con su enlace a /discografia
	static async getPublic() {
		const setlist = await StreamSetlistRepository.get();

		return {
			intro: setlist?.intro ?? STREAM.SETLIST_DEFAULT_INTRO,
			items: (setlist?.items ?? [])
				.map(toItem)
				.filter(isPublic)
				.map((item) =>
					item.type === SONG
						? { type: SONG, id: item.id, title: item.song.title, href: songPath(item.album, item.song) }
						: { type: ALBUM, id: item.id, title: item.album.title, href: albumPath(item.album) },
				),
		};
	}

	// Dashboard: el repertorio guardado (también lo no publicado, marcado) y el catálogo para elegir
	static async getEditor() {
		const [setlist, catalog] = await Promise.all([
			StreamSetlistRepository.get(),
			AlbumsRepository.findCatalog(),
		]);

		return {
			intro: setlist?.intro ?? STREAM.SETLIST_DEFAULT_INTRO,
			items: (setlist?.items ?? []).map((row) => {
				const item = toItem(row);
				return { type: item.type, id: item.id, published: isPublic(item) };
			}),
			catalog,
		};
	}

	// Reemplaza el texto y la lista completa (en el orden recibido) en una transacción
	static async save(input) {
		const { intro, items } = parseOrThrow(streamSetlistSchema, input);

		await withTransaction((transaction) =>
			StreamSetlistRepository.replace(
				{
					intro,
					items: items.map((item) =>
						item.type === SONG ? { songId: item.id } : { albumId: item.id },
					),
				},
				{ transaction },
			),
		);

		return successResponseWrapper({ intro, count: items.length }, 'Repertorio guardado');
	}
}

export default StreamSetlistService;
