import Image from 'next/image';

// Archivos oficiales (SVG en negro; la versión blanca es el mismo archivo invertido). También son
// los que se descargan desde Prensa y el Manual de marca.
export const LOGO_SRC =
	'https://assets.daliahbanda.com/brand/logos/icon/logo-d-daliah-vector-v1.svg';
export const LOGO_COMPLETO_SRC =
	'https://assets.daliahbanda.com/brand/logos/full/logo-daliah-vector.svg';

export default function DaliahLogo({
	invert = true,
	className = '',
	...props
}) {
	const classes = [invert && 'invert', className].filter(Boolean).join(' ');

	return (
		<Image
			width={763.92}
			height={763.92}
			className={classes || undefined}
			{...props}
			src={LOGO_SRC}
			alt='Logo de Daliah Banda'
		/>
	);
}

export function DaliahLogoCompleto({
	invert = true,
	className = '',
	...props
}) {
	const classes = [invert && 'invert', className].filter(Boolean).join(' ');

	return (
		<Image
			width={1024}
			height={528}
			className={classes || undefined}
			{...props}
			src={LOGO_COMPLETO_SRC}
			alt='Logo completo de Daliah Banda'
		/>
	);
}
