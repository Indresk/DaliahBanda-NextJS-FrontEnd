import Button from '@/frontend/components/buttons/GeneralButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Heading from '@/frontend/components/ui/Heading';
import Tag from '@/frontend/components/ui/Tag';
import { MAIN_PLATFORM } from '../_lib/live';
import { longDate, shortDate, timeRange } from '../_lib/schedule';
import PlatformLinks from './PlatformLinks';
import PlatformIcon from '@/frontend/assets/icons/PlatformIcon';

// Cartelera: estado, título de la página y el próximo ensayo en grande (fondo magenta)
//  start, end  inicio y fin del próximo ensayo (Date)
export default function LiveBillboard({ isLive, start, end }) {
	return (
		<section className='bg-primary px-8 py-14 text-white md:px-14'>
			<div className='mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]'>
				<div className='flex flex-col gap-6'>
					<div className='flex flex-wrap items-center gap-3'>
						{isLive ? (
							<Tag className='bg-white font-bold text-primary'>● En vivo</Tag>
						) : (
							<Tag className='bg-black/35 font-bold text-white'>Sin transmisión</Tag>
						)}
						<Eyebrow className='text-white'>Ensayo oficial vía Kick · Bogotá</Eyebrow>
					</div>
					<Heading as='h1' size='display' className='text-white'>
						Daliah Banda en vivo
					</Heading>
					<p className='max-w-md'>
						Transmisión en directo de los ensayos oficiales de Daliah Banda, banda de
						metalcore y pop emo punk formada en Bogotá, Colombia. Sigue el proceso creativo,
						la ejecución instrumental y la energía real de la agrupación en tiempo real.
					</p>
				</div>

				<div className='flex flex-col gap-4'>
					<Eyebrow className='text-white'>Próximo ensayo en vivo</Eyebrow>
					<time
						dateTime={start.toISOString()}
						className='font-headline text-8xl leading-[0.85] font-bold tracking-tighter md:text-[11.5rem]'>
						{shortDate(start)}
					</time>
					<div className='flex flex-wrap items-end justify-between gap-6 border-t border-white/60 pt-4'>
						<div className='flex flex-col gap-0.5'>
							<span className='font-headline text-3xl font-bold uppercase tracking-tighter'>
								{timeRange(start, end)}
							</span>
							<span className='text-sm'>
								{`Hora Colombia (UTC-5) · ${longDate(start)}`}
							</span>
						</div>
						<Button
							href={MAIN_PLATFORM.url}
							target='_blank'
							rel='noopener noreferrer'
							variant='invert'
							size='sm'>
							<PlatformIcon icon={MAIN_PLATFORM.icon} />
							Seguir en Kick
						</Button>
					</div>
					<PlatformLinks onPrimary />
				</div>
			</div>
		</section>
	);
}
