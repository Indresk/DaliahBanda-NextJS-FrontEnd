'use client';

import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import Button from './GeneralButton';

// Abre el diálogo de impresión del navegador (desde ahí se guarda como PDF). Lo que no debe salir
// en el papel se marca con `print:hidden`; este botón ya lo lleva.
export default function PrintButton({
	label = 'Descargar PDF',
	variant = 'outline',
	size = 'xs',
	className,
	defaultIcon = true,
	...props
}) {
	return (
		<Button
			type='button'
			variant={variant}
			size={size}
			className={`print:hidden ${className ?? ''}`}
			onClick={() => window.print()}
			{...props}>
			{defaultIcon && (
				<MSOIcon className='-my-1 text-base leading-none'>
					picture_as_pdf
				</MSOIcon>
			)}
			{label}
		</Button>
	);
}
