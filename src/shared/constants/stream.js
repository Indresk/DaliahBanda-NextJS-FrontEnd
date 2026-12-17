export const STREAM = Object.freeze({
	// Etiqueta de la caché de Next que contiene el estado en vivo (ver liveStatus.cache.js)
	STATUS_TAG: 'live-status',
	// Si el webhook de fin se pierde, pasado este tiempo se deja de mostrar como "en vivo"
	MAX_LIVE_HOURS: 12,
	// Cada cuánto caduca la caché como respaldo si no llega ningún webhook (segundos)
	CACHE_FALLBACK_SECONDS: 900,
	// Repertorio del próximo ensayo (/en-vivo, editable en Dashboard > Transmisión)
	SETLIST_TAG: 'stream-setlist',
	SETLIST_INTRO_MAX: 500,
	SETLIST_MAX_ITEMS: 12,
	// Texto inicial mientras nadie lo edite
	SETLIST_DEFAULT_INTRO:
		'Durante la sesión se trabajará repertorio actual y material inédito, incluyendo canciones como:',
});

// Qué puede ir en el repertorio del ensayo: una canción o un álbum (enlazan a su página en /discografia)
export const SETLIST_ITEM_TYPES = Object.freeze({
	SONG: 'song',
	ALBUM: 'album',
});
