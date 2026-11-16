import { twMerge } from 'tailwind-merge';

// Etiqueta pequeña sobre un título ("Álbum · 2026", "Canción"). El rosa depende del fondo:
//  por defecto primary-light (sobre negro); `onSurface` usa primary-ultra-light (sobre darkgray);
//  `muted` la pinta en gris.
export default function Eyebrow({
	as: Tag = 'small',
	onSurface = false,
	muted = false,
	className,
	children,
}) {
	const color = muted
		? 'text-lightgray'
		: onSurface
			? 'text-primary-ultra-light'
			: 'text-primary-light';

	return (
		<Tag
			className={twMerge(
				'block font-headline text-[12px] uppercase tracking-tighter',
				color,
				className,
			)}>
			{children}
		</Tag>
	);
}
