import Image from '@/frontend/components/ui/FadeImage';
import Link from 'next/link';
import { getActiveMembers } from '@/backend/services/members.cache';
import { getFeaturedSong } from '@/backend/services/music.cache';
import ShareButton from '@/frontend/components/buttons/ShareButton';
import Button from '@/frontend/components/buttons/GeneralButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import Tag from '@/frontend/components/ui/Tag';
import JsonLd from '@/frontend/seo/JsonLd';
import { buildMetadata } from '@/frontend/seo/buildMetadata';
import { pressMeta } from '@/frontend/seo/pages/about.meta';
import { buildBreadcrumbSchema } from '@/frontend/seo/schema/breadcrumb';
import { ALBUM_TYPE_LABELS } from '@/shared/constants';
import { songPath, songReleaseDate } from '@/shared/utils/music';
import { aboutCrumbs } from '../_lib/breadcrumbs';
import LockIcon from '@/frontend/assets/icons/LockIcon';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import {
	GUIDES,
	getGuide,
	guideNumber,
	guidePath,
	guideTitle,
} from './_lib/guides';
import {
	LOGOS,
	LONG_BIO,
	ORGANIZER_FILES,
	PENDING_LINKS,
	PHOTOS,
	QUICK_FACTS,
	SHORT_BIO,
} from './_lib/press';
import PrintButton from '@/frontend/components/buttons/PrintButton';

export const metadata = buildMetadata(pressMeta);

const brandManual = getGuide('manual-de-marca');

const ttl = 'font-headline font-bold uppercase tracking-tighter text-white';

// Tarjeta de dato rápido (género, origen…); con `href` el valor es un enlace
function FactCard({ label, value, href }) {
	return (
		<div className='flex min-w-0 flex-col gap-2 bg-darkgray p-6'>
			<Eyebrow onSurface>{label}</Eyebrow>
			{href ? (
				<Link href={href} className={`${ttl} text-lg hover:text-primary-light`}>
					{value}
				</Link>
			) : (
				<p className={`${ttl} text-lg`}>{value}</p>
			)}
		</div>
	);
}

export default async function Press() {
	const [members, featured] = await Promise.all([
		getActiveMembers(),
		getFeaturedSong(),
	]);

	const latestRelease = featured && {
		value:
			`${featured.title} · ${ALBUM_TYPE_LABELS[featured.album.type]} ${String(
				songReleaseDate(featured, featured.album) ?? '',
			).slice(0, 4)}`.trim(),
		href: songPath(featured.album, featured),
	};

	return (
		<div className='flex flex-col gap-24 px-8 py-14 md:px-14'>
			<JsonLd data={buildBreadcrumbSchema(aboutCrumbs({ press: true }))} />

			{/* INTRO */}
			<section className='grid items-end gap-14 lg:grid-cols-5'>
				<div className='flex flex-col gap-6 lg:col-span-3'>
					<div>
						<Eyebrow>Press Kit</Eyebrow>
						<Heading
							as='h1'
							size='display'
							subtitle='Material oficial para medios y organizadores'>
							Prensa y <Highlight>medios</Highlight>
						</Heading>
					</div>
					<p className='max-w-2xl text-lg'>
						Todo lo que necesitas para hablar de Daliah Banda: biografía, logos,
						fotos en alta resolución, rider técnico y las guías de marca. Si
						falta algo, escríbenos.
					</p>
					<div className='flex flex-wrap lg:flex-nowrap gap-4'>
						<PrintButton
							label='Descargar press kit'
							variant='primary'
							size='md'
							rightArrow
							fullWidth
							defaultIcon={false}></PrintButton>
						<Button
							href='/sobre-nosotros/contacto'
							className='print:hidden'
							variant='outline'
							fullWidth>
							Escribenos directamente
						</Button>
					</div>
				</div>
				<figure className='relative aspect-4/3 w-full lg:col-span-2'>
					<Image
						fill
						priority
						sizes='(min-width: 1024px) 45vw, 100vw'
						className='object-cover'
						src='https://assets.daliahbanda.com/images/live/unal/show-randb3/unal-show3-2-v1.jpeg'
						alt='Daliah Banda tocando en vivo en la Universidad Nacional.'
					/>
				</figure>
			</section>

			{/* DATOS RÁPIDOS + PRESS KIT */}
			<section id='kit' className='flex scroll-mt-24 flex-col gap-4'>
				<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
					{QUICK_FACTS.map((fact) => (
						<FactCard key={fact.label} {...fact} />
					))}
					{latestRelease && (
						<FactCard
							label='Último lanzamiento'
							value={latestRelease.value}
							href={latestRelease.href}
						/>
					)}
				</div>
				<div className='flex flex-wrap items-center justify-between gap-6 bg-primary p-8 print:hidden'>
					<div className='flex max-w-2xl flex-col gap-2'>
						<p className={`${ttl} text-2xl`}>Press kit completo</p>
						<p className='text-white'>
							Biografía, logos, fotos, rider técnico y guías en un solo archivo.
						</p>
					</div>
					<Button variant='invert' href={PENDING_LINKS.pressKit}>
						Descargar ZIP
					</Button>
				</div>
			</section>

			{/* BIOGRAFÍA + FORMACIÓN */}
			<section className='flex flex-col gap-8'>
				<Heading subtitle='Lista para copiar y publicar'>
					Bio<Highlight>grafía</Highlight>
				</Heading>
				<div className='grid gap-4 lg:grid-cols-2'>
					<article className='flex flex-col gap-4 bg-darkgray p-6'>
						<Eyebrow onSurface>Versión corta</Eyebrow>
						<p>{SHORT_BIO}</p>
						<div className='mt-auto print:hidden'>
							<ShareButton action='text' value={SHORT_BIO} />
						</div>
					</article>
					<article className='flex flex-col gap-4 bg-darkgray p-6'>
						<Eyebrow onSurface>Versión larga</Eyebrow>
						{LONG_BIO.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
						<div className='mt-auto print:hidden'>
							<ShareButton action='text' value={LONG_BIO.join('\n\n')} />
						</div>
					</article>
				</div>
			</section>

			<section className='flex flex-col gap-8'>
				<Heading>
					Formación <Highlight>actual</Highlight>
				</Heading>
				{members.length > 0 && (
					<div className='flex flex-col'>
						<ul>
							{members.map((member) => (
								<li key={member.id}>
									<Link
										href={`/sobre-nosotros/integrantes/${member.slug}`}
										className='group flex flex-wrap items-center justify-between gap-4 border-b border-darkgray py-5'>
										<span
											className={`${ttl} text-lg group-hover:text-primary-light`}>
											{member.name}
										</span>
										<span className='text-sm text-lightgray'>
											{member.instrument}
										</span>
									</Link>
								</li>
							))}
						</ul>
						<Button
							href='/sobre-nosotros/integrantes'
							variant='textLink'
							rightArrow
							size='noPadding'
							className='mt-6 self-start print:hidden'>
							Conoce a los integrantes
						</Button>
					</div>
				)}
			</section>

			{/* LOGOS */}
			<section className='flex flex-col gap-8'>
				<Heading subtitle='Vectoriales, a una sola tinta'>
					Logos <Highlight>oficiales</Highlight>
				</Heading>

				<div className='grid gap-4 lg:grid-cols-2'>
					{LOGOS.map((logo) => (
						<article
							key={logo.title}
							className='flex flex-col gap-4 bg-darkgray p-6'>
							<div className='grid grid-cols-2'>
								<div className='flex aspect-square items-center justify-center bg-black'>
									<logo.Logo className={`h-auto ${logo.size}`} />
								</div>
								<div className='flex aspect-square items-center justify-center bg-silver'>
									<logo.Logo invert={false} className={`h-auto ${logo.size}`} />
								</div>
							</div>
							<Heading as='h3' size='title'>
								{logo.title}
							</Heading>
							<p className='text-sm text-lightgray'>{logo.description}</p>
							<div className='print:hidden'>
								<Button
									href={logo.src}
									variant='secondary'
									size='sm'
									target='_blank'
									rel='noopener'
									download>
									Descargar SVG
								</Button>
							</div>
						</article>
					))}
				</div>

				<p className='text-sm text-lightgray'>
					Antes de usarlos, revisa el{' '}
					<Link
						href={guidePath(brandManual)}
						className='text-primary-light hover:underline'>
						{guideTitle(brandManual)}
					</Link>
					: tamaños mínimos, área de protección y usos incorrectos.
				</p>
			</section>

			{/* FOTOS → GALERÍA */}
			<section className='flex flex-col gap-8'>
				<div className='flex flex-wrap items-end justify-between gap-4'>
					<Heading subtitle='Alta resolución · uso editorial con crédito'>
						Fotos <Highlight>oficiales</Highlight>
					</Heading>
					<Button
						href='/galeria'
						className='print:hidden'
						variant='outline'
						size='sm'
						rightArrow>
						Ver galería completa
					</Button>
				</div>
				<ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
					{PHOTOS.map((photo) => (
						<li key={photo.src}>
							<Link href={photo.link} className='group flex flex-col gap-2'>
								<div className='relative aspect-3/2 overflow-hidden'>
									<Image
										fill
										sizes='(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'
										className='object-cover transition-transform duration-500 group-hover:scale-105'
										src={photo.src}
										alt={photo.alt}
									/>
									<span className='absolute inset-0 flex items-end bg-linear-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100'>
										<span className='font-headline text-sm font-bold uppercase tracking-tighter text-white flex items-center gap-2'>
											Ver en la galería
											<MSOIcon className='text-base'>arrow_forward</MSOIcon>
										</span>
									</span>
								</div>
								<span className='text-sm text-lightgray group-hover:text-primary-light'>
									{photo.caption}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</section>

			{/* ORGANIZADORES */}
			<section className='flex flex-col gap-8 print:hidden'>
				<Heading subtitle='Para venues, festivales y producción'>
					Para <Highlight>organizadores</Highlight>
				</Heading>
				<ul className='border-t border-lightgray'>
					{ORGANIZER_FILES.map((file) => (
						<li
							key={file.title}
							className='flex flex-wrap items-center justify-between gap-4 border-b border-darkgray py-5'>
							<div className='flex flex-col gap-1'>
								<Heading as='h3' size='title'>
									{file.title}
								</Heading>
								<p className='text-sm text-lightgray'>{file.description}</p>
							</div>
							<div className='flex items-center gap-4'>
								<Tag tone='neutral'>PDF</Tag>
								<Button href={file.href} size='sm'>
									Descargar
								</Button>
							</div>
						</li>
					))}
				</ul>
			</section>

			{/* GUÍAS DE MARCA */}
			<section className='flex flex-col gap-8 print:hidden'>
				<Heading subtitle='Para crear piezas, textos y páginas con la identidad de Daliah'>
					Guías de <Highlight>marca</Highlight>
				</Heading>
				<ul className='grid gap-4 md:grid-cols-3'>
					{GUIDES.map((guide) => (
						<li key={guide.slug}>
							<Link
								href={guidePath(guide)}
								className='group flex h-full flex-col gap-3 bg-darkgray p-6 transition-colors hover:bg-primary'>
								<span className='flex items-center justify-between gap-4'>
									<Eyebrow onSurface className='group-hover:text-white'>
										{`Guía ${guideNumber(guide)}`}
									</Eyebrow>
									{guide.internal && (
										<LockIcon label className='group-hover:text-white' />
									)}
								</span>
								<span className={`${ttl} text-2xl`}>{guideTitle(guide)}</span>
								<span className='text-sm text-lightgray group-hover:text-white'>
									{guide.description}
								</span>
								<span className='mt-auto font-headline font-bold uppercase text-primary-light group-hover:text-white flex items-center gap-2'>
									Ver guía{' '}
									<MSOIcon className='text-base'>arrow_forward</MSOIcon>
								</span>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
