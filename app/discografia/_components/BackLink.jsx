import Link from 'next/link';
import { ArrowBack } from '@/frontend/assets/icons/Arrows';

export default function BackLink({ href }) {
	return (
		<Link
			href={href}
			className='flex shrink-0 items-center gap-2 text-sm text-primary-light '>
			<ArrowBack className='text-base' />
			<span className='hover:underline'>Volver</span>
		</Link>
	);
}
