import Link from 'next/link';
import { twMerge } from 'tailwind-merge';

// Tonos:
//  brand    etiqueta de contenido (temas de un artículo); la de por defecto
//  live     en vivo / destacado
//  success, warning, danger, neutral   estados (activo, borrador, error, inactivo)
const TONES = {
	brand: 'bg-darkgray text-primary-ultra-light',
	live: 'bg-primary text-white',
	success: 'bg-success-surface text-success',
	warning: 'bg-warning-surface text-warning',
	danger: 'bg-danger-surface text-danger',
	neutral: 'bg-neutral-surface text-neutral',
};

// Etiqueta pequeña. Con `href` es un enlace que se rellena de primary al pasar el cursor.
export default function Tag({ tone = 'brand', href, className, children }) {
	const classes = twMerge(
		'inline-block px-2 py-1 font-headline text-xs uppercase tracking-tight',
		TONES[tone],
		href && 'transition-colors hover:bg-primary hover:text-white',
		className,
	);

	if (href)
		return (
			<Link href={href} className={classes}>
				{children}
			</Link>
		);

	return <span className={classes}>{children}</span>;
}
