import Link from 'next/link';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import LockIcon from '@/frontend/assets/icons/LockIcon';
import { GUIDES, guidePath, guideTitle } from '../../_lib/guides';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';

// Índice lateral de una guía (anclas a sus secciones) y enlaces a las otras guías. En escritorio
// queda fijo al hacer scroll.
//  sections  [{ id, label }] exportado por el MDX de la guía
export default function GuideAside({ guide, sections }) {
	const others = GUIDES.filter((item) => item !== guide);

	return (
		<aside className='flex flex-col gap-8 lg:sticky lg:top-8 lg:self-start lg:pt-14 print:hidden'>
			<div className='flex flex-col gap-4'>
				<Eyebrow muted>Contenido</Eyebrow>
				<nav aria-label={`Secciones de ${guideTitle(guide)}`}>
					<ol>
						{sections.map((section, index) => (
							<li key={section.id}>
								<a
									href={`#${section.id}`}
									className='flex gap-3 border-b border-darkgray py-2.5 font-headline text-sm uppercase tracking-tighter hover:text-primary-light'>
									<span className='font-bold text-primary-light'>
										{String(index + 1).padStart(2, '0')}
									</span>
									{section.label}
								</a>
							</li>
						))}
					</ol>
				</nav>
			</div>
			<div className='flex flex-col gap-2'>
				<Eyebrow muted>Otras guías</Eyebrow>
				{others.map((item) => (
					<Link
						key={item.slug}
						href={guidePath(item)}
						className='text-sm hover:text-primary-light flex items-center gap-2'>
						{guideTitle(item)}
						<MSOIcon className='text-base'>arrow_forward</MSOIcon>
						{item.internal && <LockIcon />}
					</Link>
				))}
			</div>
		</aside>
	);
}
