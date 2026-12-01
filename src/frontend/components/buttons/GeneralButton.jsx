'use client';
import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import { twMerge } from 'tailwind-merge';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';

// `button` = colores en reposo; `fill` = la capa que se desliza desde la izquierda al pasar el cursor
const variants = {
	primary: {
		button: 'bg-primary text-white hover:text-primary',
		fill: 'bg-white border-primary border-y',
	},
	secondary: {
		button:
			'border-2 border-primary text-primary-light bg-transparent hover:text-white',
		fill: 'bg-primary border-white border-y',
	},
	invert: {
		button: 'bg-white text-primary hover:text-white',
		fill: 'bg-primary border-white border-y',
	},
	// Botón con borde gris para acciones secundarias en grupo (compartir, copiar enlace)
	outline: {
		button:
			'border border-lightgray text-white bg-transparent hover:border-primary',
		fill: 'bg-primary',
	},
	// Botón sobre superficie darkgray (paginación)
	surface: {
		button: 'bg-darkgray text-white',
		fill: 'bg-primary',
	},
	textLink: {
		button: 'bg-transparent text-white hover:text-primary-light',
		fill: 'bg-white',
	},
	ghost: {
		button: 'bg-transparent text-lightgray hover:text-white',
		fill: 'bg-transparent',
	},
	disabled: {
		button: 'bg-lightgray text-darkgray',
		fill: 'bg-transparent',
	},
};

const sizes = {
	noPadding: 'text-base',
	xs: 'px-3 py-2 text-xs',
	sm: 'px-4 py-2 text-sm',
	md: 'px-6 py-2 text-base',
	lg: 'px-8 py-3 text-lg',
};

// Botón de la marca. Con `href` se pinta como enlace (<Link>) con el mismo aspecto; no envolverlo en
// <Link> (quedaría un <button> dentro de un <a>, HTML inválido).
export default function Button({
	children,
	variant = 'primary',
	size = 'md',
	fullWidth = false,
	className = '',
	rightArrow = false,
	href,
	...props
}) {
	const current = variants[variant];
	const isDisabled = variant === 'disabled';

	// Un <a> con display:flex ocuparía todo el ancho: como enlace va inline-flex (tamaño del
	// contenido, como un <button>). fullWidth y las clases de display del llamador siguen aplicando.
	const isLink = href && !isDisabled;
	const classes = twMerge(
		isLink ? 'inline-flex' : 'flex',
		'group relative isolate items-center justify-center gap-4 font-headline font-bold uppercase transition-all duration-300',
		isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
		variant !== 'textLink' && 'overflow-hidden',
		sizes[size],
		current.button,
		fullWidth && 'w-full',
		className,
	);

	const content = (
		<>
			<span
				className={[
					'absolute inset-y-0 left-[-1%] w-0 -z-10 transition-all duration-700 group-hover:w-[101%]',
					rightArrow && variant === 'textLink' && 'group-hover:w-[109%]',
					current.fill,
				].join(' ')}
			/>
			<span className='relative z-10 flex items-center gap-4'>
				{children}
				{rightArrow && (
					<MSOIcon className='group-hover:translate-x-5'>
						arrow_right_alt
					</MSOIcon>
				)}
			</span>
		</>
	);

	if (isLink)
		return (
			<Link href={href} className={classes} {...props}>
				{content}
			</Link>
		);

	return (
		<button className={classes} disabled={isDisabled} {...props}>
			{content}
		</button>
	);
}

// Botón de envío de un formulario: se deshabilita mientras la acción está en curso
export function SubmitButton({ children, variant, ...props }) {
	const { pending } = useFormStatus();

	return (
		<Button type='submit' variant={pending ? 'disabled' : variant} {...props}>
			{children}
		</Button>
	);
}
