// Guías de marca de la sala de prensa (/sobre-nosotros/prensa/<slug>). El texto de cada guía
// vive en `_content/<slug>.mdx`; aquí solo lo que comparten la página, las migas, la metadata y
// las tarjetas de Prensa. `load` importa el MDX solo cuando se pinta esa guía.
//  title / highlight  título del h1; `highlight` es la palabra en magenta (va al final del título)
//  updatedAt          fecha de la última revisión del contenido (YYYY-MM-DD)
//  internal           solo para admin y member: el proxy la protege (auth.middleware, PROTECTED_PATHS),
//                     no se indexa ni va al sitemap y sus enlaces llevan candado
export const GUIDES = [
	{
		slug: 'manual-de-marca',
		title: 'Manual de',
		highlight: 'marca',
		description: 'Logotipo, color, tipografía, elementos gráficos y qué no hacer.',
		lead: 'Cómo aplicar el logotipo, los colores, las tipografías y los elementos gráficos de Daliah Banda en cualquier medio: impresos, pancartas, redes, merch o páginas nuevas.',
		updatedAt: '2026-12-01',
		load: () => import('../_content/manual-de-marca.mdx'),
	},
	{
		slug: 'guia-de-estilo',
		title: 'Guía de',
		highlight: 'estilo',
		description:
			'Voz y tono, redacción y cómo escribir cada pieza a nombre de la banda.',
		lead: 'Cómo suena Daliah Banda y cómo se escribe a su nombre: voz y tono, nombres, fechas y números, y la estructura de cada tipo de pieza.',
		updatedAt: '2026-12-01',
		load: () => import('../_content/guia-de-estilo.mdx'),
	},
	{
		slug: 'guia-web',
		title: 'Guía',
		highlight: 'web',
		description:
			'Maquetación, componentes, textos del sitio, accesibilidad y SEO.',
		lead: 'Reglas para diseñar, maquetar y publicar en daliahbanda.com: retícula, componentes, textos de la interfaz, accesibilidad y SEO.',
		updatedAt: '2026-12-01',
		internal: true,
		load: () => import('../_content/guia-web.mdx'),
	},
];

export const guidePath = (guide) => `/sobre-nosotros/prensa/${guide.slug}`;

// Título completo en texto plano ("Manual de marca")
export const guideTitle = (guide) => `${guide.title} ${guide.highlight}`;

// Miga de la guía para aboutCrumbs({ guide })
export const guideCrumb = (guide) => ({
	label: guideTitle(guide),
	href: guidePath(guide),
});

// Guías visibles para todos (las que van al sitemap)
export const PUBLIC_GUIDES = GUIDES.filter((guide) => !guide.internal);

// ¿El enlace apunta a una guía interna? (para los enlaces escritos dentro del MDX; admite #ancla)
export const isInternalGuideHref = (href) =>
	GUIDES.some(
		(guide) =>
			guide.internal && (href === guidePath(guide) || href.startsWith(`${guidePath(guide)}#`)),
	);

export const getGuide = (slug) => GUIDES.find((guide) => guide.slug === slug) ?? null;

// Número de la guía con dos cifras ("01"), según su orden en GUIDES
export const guideNumber = (guide) =>
	String(GUIDES.indexOf(guide) + 1).padStart(2, '0');

// Guía siguiente (la última vuelve a la primera)
export const nextGuide = (guide) =>
	GUIDES[(GUIDES.indexOf(guide) + 1) % GUIDES.length];
