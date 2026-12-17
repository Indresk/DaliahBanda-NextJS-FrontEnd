import Link from 'next/link';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import LockIcon from '@/frontend/assets/icons/LockIcon';
import { guidePath, guideTitle, nextGuide } from '../../_lib/guides';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';

const ttl =
	'font-headline text-2xl font-bold uppercase tracking-tighter flex items-center gap-2';

// Pie de una guía: volver a Prensa o pasar a la guía siguiente
export default function GuideFooterNav({ guide }) {
	const next = nextGuide(guide);

	return (
		<nav
			aria-label='Otras guías'
			className='grid gap-4 pt-10 sm:grid-cols-2 print:hidden'>
			<Link
				href='/sobre-nosotros/prensa'
				className='flex flex-col gap-2 bg-darkgray p-6 hover:text-primary-light'>
				<Eyebrow onSurface>Volver</Eyebrow>
				<span className={ttl}>
					<MSOIcon>arrow_back</MSOIcon>Prensa
				</span>
			</Link>
			<Link
				href={guidePath(next)}
				className='flex flex-col gap-2 bg-primary p-6 text-white hover:bg-primary/85'>
				<span className='flex items-center justify-between gap-4'>
					<Eyebrow className='text-white'>Siguiente guía</Eyebrow>
					{next.internal && <LockIcon label className='text-white' />}
				</span>
				<span className={ttl}>
					{guideTitle(next)}
					<MSOIcon>arrow_forward</MSOIcon>
				</span>
			</Link>
		</nav>
	);
}
