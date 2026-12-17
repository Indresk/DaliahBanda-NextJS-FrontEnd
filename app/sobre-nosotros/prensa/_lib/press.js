import DaliahLogo, {
	DaliahLogoCompleto,
	LOGO_COMPLETO_SRC,
	LOGO_SRC,
} from '@/frontend/assets/svg/DaliahLogo';

// Contenido de la sala de prensa (/sobre-nosotros/prensa)

// Enlaces pendientes: reemplazar '#' por la URL del archivo cuando exista
export const PENDING_LINKS = {
	pressKit: '#',
	rider: '#',
	stagePlot: '#',
};

// Datos rápidos fijos; el último lanzamiento se añade en la página (canción destacada)
export const QUICK_FACTS = [
	{ label: 'Género', value: 'Metalcore · Pop emo punk · Rock alternativo' },
	{ label: 'Origen', value: 'Bogotá, Colombia' },
	{ label: 'Desde', value: '2018' },
];

// Logo: componente para la vista previa; src: archivo que se descarga
export const LOGOS = [
	{
		title: 'Emblema "D"',
		description:
			'Para piezas pequeñas: perfiles, stickers, merch. Mínimo 24 px o 10 mm.',
		src: LOGO_SRC,
		Logo: DaliahLogo,
		size: 'w-2/5',
	},
	{
		title: 'Logotipo completo',
		description:
			'Para piezas protagonistas: portadas, afiches, pancartas. Mínimo 160 px o 30 mm.',
		src: LOGO_COMPLETO_SRC,
		Logo: DaliahLogoCompleto,
		size: 'w-4/5',
	},
];

// Selección curada de la galería: cada foto lleva a /galeria
export const PHOTOS = [
	{
		src: 'https://assets.daliahbanda.com/images/live/unal/show-randb3/unal-show3-1-v1.jpg',
		alt: 'Daliah Banda en vivo en la tercera edición del Rock and Blend, Universidad Nacional.',
		caption: 'En vivo · Rock and Blend',
		link: '/galeria/eventos/rock-and-blend-2',
	},
	{
		src: 'https://assets.daliahbanda.com/images/live/kaiju/kaiju-show-v1.jpeg',
		alt: 'Daliah Banda en vivo en el bar Kaiju.',
		caption: 'En vivo · Kaiju',
		link: '/galeria',
	},
	{
		src: 'https://assets.daliahbanda.com/images/live/unal/show-randb3/unal-postentrevista-3-v1.jpg',
		alt: 'Toda la banda posando durante la entrevista después de la tercera edición del Rock and Blend.',
		caption: 'Retrato de banda',
		link: '/galeria',
	},
	{
		src: 'https://assets.daliahbanda.com/images/covers/intento-sobrevivir-v2.jpg',
		alt: 'Portada del álbum Intento Sobrevivir.',
		caption: 'Portada · Intento Sobrevivir',
		link: '/galeria',
	},
	{
		src: 'https://assets.daliahbanda.com/images/backstage/recording-silvia-1-v1.webp',
		alt: 'Silvia grabando voces en el estudio.',
		caption: 'Estudio · grabación',
		link: '/galeria',
	},
	{
		src: 'https://assets.daliahbanda.com/images/backstage/backstage-usb2-v1.jpg',
		alt: 'Daliah Banda posando en los camerinos de la Universidad San Buenaventura en Bogotá.',
		caption: 'Backstage · San Buenaventura',
		link: '/galeria/eventos/usb-2025',
	},
];

export const SHORT_BIO =
	'Daliah Banda es una banda de metalcore, pop emo punk y rock alternativo de Bogotá, formada en 2018. Sus letras hablan de salud mental, de sobrevivir en la ciudad y de lo que pasa entre amigos que comparten escenario.';

export const LONG_BIO = [
	'Somos una agrupación musical colombiana con más de ocho años de trayectoria en la escena alternativa. Nuestra propuesta nace del punk rock y el pop punk clásico, integrando la complejidad del metal progresivo para crear un sonido energético y contemporáneo.',
	'En nuestras letras abordamos temáticas emocionales, sociales y políticas, invitando a la reflexión personal y colectiva.',
];

export const ORGANIZER_FILES = [
	{
		title: 'Rider técnico',
		description:
			'Backline, canales de entrada, monitoreo y necesidades de camerino.',
		href: PENDING_LINKS.rider,
	},
	{
		title: 'Stage plot',
		description:
			'Ubicación de integrantes, instrumentos y monitores en tarima.',
		href: PENDING_LINKS.stagePlot,
	},
];
