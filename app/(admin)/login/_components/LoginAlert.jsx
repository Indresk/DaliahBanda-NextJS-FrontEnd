import MSOIcon from '@/frontend/assets/icons/MSOIcon';

// Caja de error del login: etiqueta, frase principal y detalle sobre fondo danger-surface.
//  error  { label, title, detail } de loginError()
export default function LoginAlert({ error }) {
	return (
		<div role='alert' className='flex items-start gap-4 bg-danger-surface p-5 text-white'>
			<MSOIcon className='flex-none text-2xl leading-none'>error</MSOIcon>
			<div className='flex flex-col gap-1.5'>
				<span className='font-headline text-xs uppercase tracking-tight text-red-100'>
					{error.label}
				</span>
				<p className='font-headline text-lg font-bold uppercase tracking-tighter'>
					{error.title}
				</p>
				<p>{error.detail}</p>
			</div>
		</div>
	);
}
