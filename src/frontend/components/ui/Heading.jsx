import { twMerge } from 'tailwind-merge';

// Tamaños de título de la marca (Space Grotesk, mayúsculas, tracking-tighter):
//  display  título de página (h1)
//  section  título de sección de la home y de listados
//  title    título de tarjeta o de bloque (canción, integrante, artículo)
//  small    título de panel lateral o de lista corta
const SIZES = {
	display: 'text-4xl md:text-6xl',
	section: 'text-3xl md:text-5xl',
	title: 'text-2xl',
	small: 'text-lg',
};

// Título de la marca. Para resaltar una palabra se usa <Highlight> dentro de children.
//  as        etiqueta HTML (h1…h4); por defecto h2
//  subtitle  línea corta bajo el título (gris, mayúsculas, pequeña)
export default function Heading({
	as: Tag = 'h2',
	size = 'section',
	subtitle,
	className,
	children,
	...props
}) {
	const heading = (
		<Tag
			className={twMerge(
				'font-headline font-bold uppercase tracking-tighter',
				SIZES[size],
				className,
			)}
			{...props}>
			{children}
		</Tag>
	);

	if (!subtitle) return heading;

	return (
		<hgroup>
			{heading}
			<p className='font-headline text-sm uppercase tracking-tighter text-lightgray'>
				{subtitle}
			</p>
		</hgroup>
	);
}

// Palabra resaltada dentro de un Heading. `onLight` para fondos claros (silver, blanco): usa
// primary, que sobre fondo oscuro no se leería.
export function Highlight({ onLight = false, children }) {
	return (
		<span className={onLight ? 'text-primary' : 'text-primary-light'}>
			{children}
		</span>
	);
}
