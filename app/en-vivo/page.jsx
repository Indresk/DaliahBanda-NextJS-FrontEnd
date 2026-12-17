import Link from 'next/link';
import { getLiveStatus } from '@/back/services/liveStatus.cache';
import { getStreamSetlist } from '@/back/services/streamSetlist.cache';
import Button from '@/frontend/components/buttons/GeneralButton';
import ShareButton from '@/frontend/components/buttons/ShareButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import JsonLd from '@/frontend/seo/JsonLd';
import { buildMetadata } from '@/frontend/seo/buildMetadata';
import { liveMeta } from '@/frontend/seo/pages/live.meta';
import { buildLiveVideoSchema } from '@/frontend/seo/schema/liveBroadcast';
import {
	getPreviousStreaming,
	getStreamingEnd,
	getStreamingStart,
} from '@/shared/utils/dates.js';
import LiveBillboard from './_components/LiveBillboard';
import LivePlayer from './_components/LivePlayer';
import PlatformLinks from './_components/PlatformLinks';
import PlatformIcon from '@/frontend/assets/icons/PlatformIcon';
import ScrollToLive from './_components/ScrollToLive';
import { MAIN_PLATFORM } from './_lib/live';
import { dayDate, timeRange } from './_lib/schedule';
import { EXPECTATIONS } from './_lib/expectations-list';

// El estado en vivo y el repertorio se invalidan por etiqueta (webhook de Kick y dashboard);
// cada hora se regenera igual para que la fecha del próximo ensayo avance.
export const revalidate = 3600;

export const metadata = buildMetadata(liveMeta);

const textLink = 'text-primary-light underline';

export default async function LiveView() {
	const [{ isLive, title, startedAt, lastStream }, setlist] = await Promise.all(
		[getLiveStatus(), getStreamSetlist()],
	);

	const start = getStreamingStart(Date.now());
	const end = getStreamingEnd(start);

	return (
		<div className='flex flex-col'>
			<JsonLd
				data={buildLiveVideoSchema({
					isLive,
					scheduledStart: start,
					scheduledEnd: end,
					previousEnd: getPreviousStreaming(end),
					liveStartedAt: startedAt,
				})}
			/>

			<LiveBillboard isLive={isLive} start={start} end={end} />

			{/* En vivo, al abrir la página se baja directo al reproductor */}
			{isLive && <ScrollToLive targetId='live-view' />}

			<div
				id='live-view'
				className='mx-auto w-full max-w-7xl scroll-mt-4 px-8 pt-12 md:px-14'>
				<Heading>
					Ensayo <Highlight>en vivo</Highlight>
				</Heading>
				<LivePlayer isLive={isLive} title={title} lastStream={lastStream} />
			</div>

			{/* REPERTORIO + QUÉ ESPERAR */}
			<div className='mx-auto grid w-full max-w-7xl gap-6 px-8 pt-24 md:px-14 lg:grid-cols-2'>
				<section
					aria-labelledby='setlist'
					className='flex min-w-0 flex-col gap-5 bg-primary p-8 text-white'>
					<Eyebrow className='text-white'>Próximo ensayo en vivo</Eyebrow>
					<Heading id='setlist' size='section' className='text-white'>
						Lo que vamos a tocar
					</Heading>
					<p>
						El ensayo en vivo está programado para el{' '}
						<strong>{dayDate(start)}</strong> desde las{' '}
						<strong>{`${timeRange(start, end)} (hora Colombia, UTC-5)`}</strong>
						. La transmisión se realiza desde Bogotá y está disponible en
						formato streaming.
					</p>
					<p>{setlist.intro}</p>
					{setlist.items.length > 0 && (
						<ul className='flex flex-wrap gap-2'>
							{setlist.items.map((item) => (
								<li key={`${item.type}-${item.id}`}>
									<Link
										href={item.href}
										className='inline-block bg-black px-4 py-2.5 font-headline text-2xl font-bold uppercase tracking-tighter text-white transition-colors hover:bg-white hover:text-primary'>
										{item.title}
									</Link>
								</li>
							))}
						</ul>
					)}
				</section>

				<section
					aria-labelledby='what-to-expect'
					className='flex min-w-0 flex-col gap-5 bg-darkgray p-8'>
					<Eyebrow onSurface>Streaming</Eyebrow>
					<Heading id='what-to-expect' size='section'>
						¿Qué puedes esperar del <Highlight>streaming?</Highlight>
					</Heading>
					<ul className='flex flex-col border-t border-lightgray'>
						{EXPECTATIONS.map((expectation) => (
							<li
								key={expectation}
								className='grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-4 border-b border-black py-3.5'>
								<span
									aria-hidden='true'
									className='mt-1.5 size-2.5 bg-primary'
								/>
								{expectation}
							</li>
						))}
					</ul>
					<p className='text-sm text-silver'>
						Cada transmisión refleja la combinación de riffs intensos,
						estructuras dinámicas y contrastes emocionales que caracterizan el
						sonido de Daliah Banda dentro de la escena alternativa colombiana.
					</p>
				</section>
			</div>

			{/* SOBRE LA BANDA */}
			<section
				aria-labelledby='about-band'
				className='mx-auto grid w-full max-w-7xl items-start gap-14 px-8 pt-24 md:px-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]'>
				<div className='flex flex-col gap-3'>
					<Eyebrow>La banda</Eyebrow>
					<Heading id='about-band' size='section'>
						Sobre Daliah <Highlight>Banda</Highlight>
					</Heading>
				</div>
				<div className='flex max-w-2xl flex-col gap-6'>
					<p>
						Formada en 2018 en Bogotá, Daliah Banda fusiona influencias del punk
						rock clásico, el pop-punk de los 2000 y la complejidad del metal
						progresivo contemporáneo. Su propuesta combina potencia
						instrumental, melodía y letras que abordan temáticas{' '}
						<strong className='text-primary-light'>
							emocionales, sociales y políticas
						</strong>
						.
					</p>
					<p>
						Con más de cinco años de trayectoria en la escena alternativa
						bogotana, la banda ha participado en eventos culturales y
						universitarios, consolidando una comunidad que conecta con su
						identidad sonora.
					</p>
					<p>
						Conoce más sobre Daliah banda en la{' '}
						<Link href='/' className={textLink}>
							página principal
						</Link>{' '}
						o explora nuestra sección de{' '}
						<Link href='/discografia' className={textLink}>
							música y lanzamientos
						</Link>
						.
					</p>
				</div>
			</section>

			{/* APOYA EL PROYECTO */}
			<section
				aria-labelledby='support'
				className='mt-24 bg-primary px-8 py-14 text-white md:px-14'>
				<div className='mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]'>
					<div className='flex flex-col gap-4'>
						<Eyebrow className='text-white'>Comunidad</Eyebrow>
						<Heading id='support' size='section' className='text-white'>
							Apoya el proyecto
						</Heading>
						<p className='max-w-xl'>
							Puedes apoyar el crecimiento de Daliah Banda compartiendo la
							transmisión, siguiendo el canal en Kick y conectando con la banda
							en sus redes sociales oficiales. El respaldo de la audiencia
							fortalece la escena metalcore y alternativa en Colombia.
						</p>
					</div>
					<div className='flex flex-col items-start gap-4'>
						<Button
							href={MAIN_PLATFORM.url}
							target='_blank'
							rel='noopener noreferrer'
							variant='invert'
							fullWidth>
							<PlatformIcon icon={MAIN_PLATFORM.icon} />
							Seguir en Kick
						</Button>
						<ShareButton
							action='share'
							value='/en-vivo'
							label='Compartir transmisión'
							variant='outline'
							size='md'
							className='border-white'
							fullWidth
						/>
						<PlatformLinks onPrimary />
					</div>
				</div>
			</section>
		</div>
	);
}
