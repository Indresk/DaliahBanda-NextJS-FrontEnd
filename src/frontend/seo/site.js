// Datos del sitio que usa toda la metadata. Se escriben una sola vez aquí.
export const SITE = Object.freeze({
	url: 'https://daliahbanda.com',
	name: 'Daliah Banda',
	alternateNames: ['Daliah', 'DaliahBanda'],
	language: 'es-CO',
	locale: 'es_CO',
	email: 'daliahbanda@gmail.com',
	foundingYear: '2018',
	city: 'Bogotá',
	country: 'CO',
	genres: ['Metalcore', 'Pop Punk', 'Emo Punk', 'Rock Alternativo', 'Metal Progresivo'],
	twitterHandle: '@daliah_banda',

	titleTemplate: '%s | Daliah Banda',
	defaultTitle: 'Daliah Banda | Metalcore · Pop Emo Punk desde Bogotá',
	defaultDescription:
		'Daliah es una banda de metalcore y pop emo punk formada en Bogotá. Su sonido mezcla punk rock, pop-punk y metal progresivo con letras sociales, emocionales y políticas.',

	// Imagen al compartir en redes (Open Graph y Twitter)
	image: Object.freeze({
		url: 'https://assets.daliahbanda.com/brand/logos/full/logo-daliah-vector-white-background-v1.webp',
		width: 1281,
		height: 675,
		alt: 'Daliah Banda - Metalcore y Pop Emo Punk desde Bogotá',
	}),

	social: Object.freeze({
		instagram: 'https://www.instagram.com/daliah_banda/',
		facebook: 'https://www.facebook.com/people/Daliah-Banda/100066621979987',
		tiktok: 'https://www.tiktok.com/@daliah.banda',
		spotify: 'https://open.spotify.com/artist/4Au3rSGOcVHXd0ufiEbmEZ',
		youtube: 'https://www.youtube.com/@daliahbanda',
		soundcloud: 'https://soundcloud.com/daliah-banda',
		kick: 'https://kick.com/daliahbanda',
		twitch: 'https://www.twitch.tv/daliahbanda',
	}),
	kickPlayerUrl: 'https://player.kick.com/daliahbanda',
});
