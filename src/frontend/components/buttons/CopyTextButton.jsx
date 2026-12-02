'use client';

import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import { useCopyLink } from '@/frontend/hooks/useCopyLink';
import Button from './GeneralButton';

// Copia un texto tal cual (biografía, descripción para medios) y confirma con "Texto copiado".
// Para copiar un enlace está CopyLinkButton.
//  showLabel=false  solo el icono (el texto queda como aria-label)
export default function CopyTextButton({
	text,
	label = 'Copiar texto',
	copiedLabel = 'Texto copiado',
	showLabel = true,
	variant = 'outline',
	size = 'xs',
	className,
}) {
	const { copied, copyText } = useCopyLink();

	return (
		<span className='flex items-center gap-2'>
			<Button
				type='button'
				variant={variant}
				size={size}
				className={className}
				aria-label={showLabel ? undefined : label}
				onClick={() => copyText(text)}>
				<MSOIcon className='-my-1 text-base leading-none'>content_copy</MSOIcon>
				{showLabel && label}
			</Button>
			<span role='status' className='text-xs text-primary-light'>
				{copied ? copiedLabel : ''}
			</span>
		</span>
	);
}
