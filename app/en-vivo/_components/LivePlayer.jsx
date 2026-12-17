import BigPlayButton from '@/frontend/assets/svg/BigPlayButton';
import Button from '@/frontend/components/buttons/GeneralButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Image from '@/frontend/components/ui/FadeImage';
import Heading from '@/frontend/components/ui/Heading';
import Tag from '@/frontend/components/ui/Tag';
import { SITE } from '@/frontend/seo/site';
import { LAST_LIVE_COVER, MAIN_PLATFORM, REPLAYS_URL } from '../_lib/live';
import { dayDate } from '../_lib/schedule';
import PlatformLinks from './PlatformLinks';
import PlatformIcon from '@/frontend/assets/icons/PlatformIcon';

// En vivo: el reproductor de Kick. Sin transmisión: un panel en su lugar con los enlaces para
// seguir el canal y, si hay datos, la tarjeta del último directo (lleva a las repeticiones).
//  title       título del directo en curso (Kick)
//  lastStream  { title, endedAt } del último directo terminado, o null
export default function LivePlayer({ isLive, title, lastStream }) {
	if (isLive) {
		return (
			<div className='flex flex-col gap-3'>
				<div className='relative aspect-video bg-black'>
					<iframe
						title={title ? `Transmisión en vivo: ${title}` : 'Transmisión en vivo de Daliah Banda'}
						src={SITE.kickPlayerUrl}
						allowFullScreen
						className='size-full'
					/>
					<Tag tone='live' className='pointer-events-none absolute top-5 left-5 font-bold'>
						● En vivo
					</Tag>
				</div>
				{title && <p className='text-sm text-lightgray'>{`${title} · Transmisión en directo desde Bogotá · Kick`}</p>}
			</div>
		);
	}

	return (
		<div className='flex flex-col gap-5'>
			<div className='flex aspect-video flex-col items-center justify-center gap-5 bg-darkgray p-10 text-center'>
				<Tag tone='neutral' className='font-bold'>
					Sin transmisión
				</Tag>
				<p className='max-w-xl text-lg'>
					No estamos en live ahora mismo, puedes seguir el canal oficial en{' '}
					<a
						href={MAIN_PLATFORM.url}
						target='_blank'
						rel='noopener noreferrer'
						className='text-primary-light underline'>
						Kick
					</a>{' '}
					para recibir notificaciones cuando inicie el próximo ensayo.
				</p>
				<Button href={MAIN_PLATFORM.url} target='_blank' rel='noopener noreferrer' size='sm'>
					<PlatformIcon icon={MAIN_PLATFORM.icon} />
					Seguir en Kick
				</Button>
				<PlatformLinks />
			</div>

			{lastStream && (
				<article className='grid items-center gap-6 bg-darkgray p-4 md:grid-cols-[17.5rem_minmax(0,1fr)_auto]'>
					<a
						href={REPLAYS_URL}
						target='_blank'
						rel='noopener noreferrer'
						aria-label='Ver repeticiones en YouTube'
						className='group relative aspect-video overflow-hidden bg-black'>
						<Image
							src={LAST_LIVE_COVER.src}
							alt=''
							fill
							sizes='(min-width: 768px) 280px, 100vw'
							className='object-cover opacity-60 transition-opacity group-hover:opacity-80'
						/>
						<BigPlayButton
							aria-hidden='true'
							className='absolute top-1/2 left-1/2 w-12 -translate-1/2 text-primary'
						/>
					</a>
					<div className='flex flex-col gap-1.5'>
						<Eyebrow>Último live</Eyebrow>
						<Heading as='h3' size='title'>
							{lastStream.title ?? 'Ensayo en vivo'}
						</Heading>
						<p className='text-xs text-lightgray'>
							<time dateTime={lastStream.endedAt}>{dayDate(new Date(lastStream.endedAt))}</time>
						</p>
					</div>
					<Button
						href={REPLAYS_URL}
						target='_blank'
						rel='noopener noreferrer'
						variant='outline'
						size='sm'>
						Ver repetición
					</Button>
				</article>
			)}
		</div>
	);
}
