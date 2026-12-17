import 'server-only';

import { MUSIC, STREAM } from '../../shared/constants';
import { createTaggedCache } from '../utils/taggedCache';
import StreamSetlistService from './streamSetlist.service';

// Repertorio del próximo ensayo para /en-vivo. Lo invalida guardarlo en el dashboard y también
// cualquier cambio de la música (títulos, slugs o publicación de canciones y álbumes).
const cache = createTaggedCache({
	tag: STREAM.SETLIST_TAG,
	revalidate: MUSIC.CACHE_FALLBACK_SECONDS,
	dependsOn: [MUSIC.CACHE_TAG],
});

export const getStreamSetlist = cache.wrap(
	async () => StreamSetlistService.getPublic(),
	['stream-setlist'],
);

export const invalidateStreamSetlist = cache.invalidate;
