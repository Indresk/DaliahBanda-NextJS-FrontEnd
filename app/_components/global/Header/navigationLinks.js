// Enlaces del menú principal. Viven aparte de Header.jsx porque los usa un componente
// cliente (MobileMenu) y Header es de servidor.
export const navigationLinks = [
	{ title: 'Discografía', link: '/discografia' },
	{ title: 'Galería', link: '/galeria' },
	{ title: 'Manifiestos', link: '/manifiestos' },
	{ title: 'Integrantes', link: '/sobre-nosotros/integrantes' },
];

export const highlightButton = {
	title: 'Sobre Nosotros',
	link: '/sobre-nosotros',
};
