import Link from 'next/link';
import { twMerge } from 'tailwind-merge';
import { ArrowForward } from '@/frontend/assets/icons/Arrows';
import Eyebrow from './Eyebrow';

// Tarjeta que es un enlace completo (guías de Prensa, press kit…): darkgray que se rellena de
// primary al pasar el cursor.
//  eyebrow      etiqueta superior
//  aside        algo al lado de la etiqueta (p. ej. <LockIcon />)
//  description  texto corto bajo el título
//  cta          texto final con flecha ("Ver guía")
export default function LinkCard({ href, eyebrow, aside, title, description, cta, className }) {
	return (
		<Link
			href={href}
			className={twMerge(
				'group flex h-full flex-col gap-3 bg-darkgray p-6 transition-colors hover:bg-primary',
				className,
			)}>
			<span className='flex items-center justify-between gap-4'>
				<Eyebrow onSurface className='group-hover:text-white'>
					{eyebrow}
				</Eyebrow>
				{aside}
			</span>
			<span className='font-headline text-2xl font-bold uppercase tracking-tighter text-white'>
				{title}
			</span>
			{description && (
				<span className='text-sm text-lightgray group-hover:text-white'>{description}</span>
			)}
			<span className='mt-auto flex items-center gap-2 font-headline font-bold uppercase text-primary-light group-hover:text-white'>
				{cta}
				<ArrowForward className='text-base' />
			</span>
		</Link>
	);
}
