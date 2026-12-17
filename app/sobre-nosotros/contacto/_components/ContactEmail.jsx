import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import Button from '@/frontend/components/buttons/GeneralButton';
import ShareButton from '@/frontend/components/buttons/ShareButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import { SITE } from '@/frontend/seo/site';

// Correo único de la banda (booking, prensa, colaboraciones): escribir o copiar
export default function ContactEmail() {
	return (
		<div className='flex flex-col gap-4 border-l-4 border-primary bg-darkgray p-6'>
			<div className='flex flex-col gap-1'>
				<Eyebrow onSurface>Booking, prensa y entrevistas</Eyebrow>
				<p className='text-sm text-lightgray'>
					Un solo correo para shows, medios y colaboraciones.
				</p>
			</div>
			<a
				href={`mailto:${SITE.email}`}
				className='flex items-center gap-3 font-headline text-xl font-bold tracking-tighter break-all text-white transition-colors hover:text-primary-light md:text-2xl'>
				<MSOIcon className='shrink-0 text-primary-light'>mail</MSOIcon>
				{SITE.email}
			</a>
			<div className='flex flex-wrap gap-3'>
				<Button href={`mailto:${SITE.email}`} size='sm'>
					Escribir correo
				</Button>
				<ShareButton
					action='text'
					value={SITE.email}
					label='Copiar correo'
					doneLabel='Correo copiado'
					size='sm'
				/>
			</div>
		</div>
	);
}
