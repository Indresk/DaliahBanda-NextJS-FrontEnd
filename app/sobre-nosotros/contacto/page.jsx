import PlatformIcon from '@/frontend/assets/icons/PlatformIcon';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import LinkCard from '@/frontend/components/ui/LinkCard';
import JsonLd from '@/frontend/seo/JsonLd';
import { buildMetadata } from '@/frontend/seo/buildMetadata';
import { contactMeta } from '@/frontend/seo/pages/about.meta';
import { buildBreadcrumbSchema } from '@/frontend/seo/schema/breadcrumb';
import { aboutCrumbs } from '../_lib/breadcrumbs';
import ContactEmail from './_components/ContactEmail';
import ContactForm from './_components/ContactForm';
import { CONTACT_SOCIALS } from './_lib/contact';

export const metadata = buildMetadata(contactMeta);

// Contacto: datos (un solo correo para todo), redes y press kit a la izquierda; formulario a la
// derecha. Los mensajes se guardan y se leen en /dashboard/messages.
export default function Contact() {
	return (
		<div className='px-8 py-14 md:px-14'>
			<JsonLd data={buildBreadcrumbSchema(aboutCrumbs({ contact: true }))} />

			<div className='grid items-start gap-14 mb-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]'>
				<div className='flex flex-col gap-6'>
					<div className='flex flex-col gap-4'>
						<div>
							<Eyebrow>Hablemos</Eyebrow>
							<Heading as='h1' size='display'>
								Contacto <Highlight>y prensa</Highlight>
							</Heading>
						</div>
						<p className='text-lg'>
							Para shows, entrevistas, colaboraciones y material de prensa.
						</p>
					</div>

					<ContactEmail />

					<section aria-label='Redes' className='flex flex-col gap-3'>
						<Eyebrow as='h2'>Redes</Eyebrow>
						{/* 3 arriba y 2 más anchas abajo (sin hueco) */}
						<ul className='grid grid-cols-2 gap-2 sm:grid-cols-6'>
							{CONTACT_SOCIALS.map((social, index) => (
								<li
									key={social.name}
									className={index < 3 ? 'sm:col-span-2' : 'sm:col-span-3'}>
									<a
										href={social.url}
										target='_blank'
										rel='noopener noreferrer'
										className='group flex h-full items-center gap-3 bg-darkgray px-4 py-3 font-headline text-sm font-bold uppercase tracking-tighter transition-colors hover:bg-primary'>
										<PlatformIcon
											icon={social.icon}
											className='size-6 text-primary-light transition-colors group-hover:text-white'
										/>
										{social.name}
									</a>
								</li>
							))}
						</ul>
					</section>
				</div>

				<ContactForm />
			</div>
			<div className='grid gap-4 sm:grid-cols-2'>
				<LinkCard
					href='/sobre-nosotros/prensa'
					eyebrow='Press kit'
					title='Fotos, biografía y logos'
					description='Material oficial para medios y organizadores.'
					cta='Ver press kit'
				/>
				<LinkCard
					href='/discografia'
					eyebrow='Discografía'
					title='Álbumes, canciones y letras'
					description='Escucha nuestra música antes de escribirnos.'
					cta='Ver discografía'
				/>
			</div>
		</div>
	);
}
