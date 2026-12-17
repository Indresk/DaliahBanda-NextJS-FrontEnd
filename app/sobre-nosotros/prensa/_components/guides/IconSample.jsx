import MSOIcon from '@/frontend/assets/icons/MSOIcon';

// Iconos lineales de ejemplo (Material Symbols Outlined) para el Manual de marca. Va aparte de
// GuideBlocks: `pnpm fonts:icons` lee como icono cualquier palabra entre comillas de los archivos
// que usan MSOIcon, y allí el tamaño de título del Heading contaría como un icono más.
export default function IconSample() {
	return (
		<div aria-hidden='true' className='flex gap-4 text-primary-light'>
			<MSOIcon className='text-4xl'>headphones</MSOIcon>
			<MSOIcon className='text-4xl'>album</MSOIcon>
			<MSOIcon className='text-4xl'>campaign</MSOIcon>
		</div>
	);
}

// Panel con el icono de documento (Guía web, "Iconos")
export function IconNote({ children }) {
	return (
		<div className='flex items-start gap-4 bg-darkgray p-6'>
			<MSOIcon className='shrink-0 text-primary-light'>description</MSOIcon>
			<div className='flex flex-col gap-2'>{children}</div>
		</div>
	);
}
