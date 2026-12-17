import { twMerge } from 'tailwind-merge';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';

// Candado para enlaces a contenido que pide sesión (p. ej. las guías internas de Prensa). Con
// `label` se ve "Interno"; sin él solo el icono, y el aviso queda para lectores de pantalla.
export default function LockIcon({ label = false, className }) {
	return (
		<span
			className={twMerge(
				'inline-flex items-center gap-1 align-middle font-headline text-xs uppercase tracking-tight text-lightgray',
				className,
			)}>
			<MSOIcon className='text-[1.1em] leading-none'>lock</MSOIcon>
			{label ? 'Interno' : <span className='sr-only'>(requiere iniciar sesión)</span>}
		</span>
	);
}
