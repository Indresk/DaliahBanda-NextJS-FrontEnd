'use client';

import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import { useCopyLink } from '@/frontend/hooks/useCopyLink';
import Button from './GeneralButton';

// Copia un enlace (solo copia; para el panel de compartir del dispositivo está ShareButton) y
// confirma con "Enlace copiado". Sin `url` copia la página actual.
//  showLabel=false  solo el icono (el texto queda como aria-label)
export default function CopyLinkButton({
	url,
	label = 'Copiar enlace',
	copiedLabel = 'Enlace copiado',
	showLabel = true,
	variant = 'outline',
	size = 'xs',
	className,
}) {
	const { copied, copy } = useCopyLink();

	return (
		<span className='flex items-center gap-2'>
			<Button
				type='button'
				variant={variant}
				size={size}
				className={className}
				aria-label={showLabel ? undefined : label}
				onClick={() => copy(url)}>
				<MSOIcon className='-my-1 text-base leading-none'>link</MSOIcon>
				{showLabel && label}
			</Button>
			<span role='status' className='text-xs text-primary-light'>
				{copied ? copiedLabel : ''}
			</span>
		</span>
	);
}
