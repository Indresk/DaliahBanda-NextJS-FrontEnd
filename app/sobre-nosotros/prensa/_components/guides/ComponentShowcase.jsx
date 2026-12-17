import BigPlayButton from '@/frontend/assets/svg/BigPlayButton';
import ShareButton from '@/frontend/components/buttons/ShareButton';
import BreadcrumbTrail from '@/frontend/components/ui/BreadcrumbTrail';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import Tag from '@/frontend/components/ui/Tag';

// Muestras reales de los componentes reutilizables (Guía web). Las muestras son inertes: no se
// enfocan ni se anuncian (así la miga de ejemplo no duplica la navegación de la página).
const SHOWCASE = [
	{
		name: 'Heading + Highlight',
		rule: 'Todo título. Una palabra resaltada.',
		demo: (
			<Heading as='p' size='small'>
				Lo que <Highlight>cantamos</Highlight>
			</Heading>
		),
	},
	{
		name: 'Eyebrow',
		rule: 'Categoría o fecha sobre un título.',
		demo: <Eyebrow onSurface>Álbum · 2026</Eyebrow>,
	},
	{
		name: 'Tag · TagList',
		rule: 'Temas en tono de marca; estados solo en interfaz.',
		demo: (
			<div className='flex flex-wrap gap-2'>
				<Tag>Escena</Tag>
				<Tag>Bogotá</Tag>
			</div>
		),
	},
	{
		name: 'BreadcrumbTrail · BackLink',
		rule: 'Páginas de segundo nivel o más.',
		demo: (
			<BreadcrumbTrail
				items={[
					{ label: 'Prensa', href: '/sobre-nosotros/prensa' },
					{ label: 'Guía web', href: '/sobre-nosotros/prensa/guia-web' },
				]}
			/>
		),
	},
	{
		name: 'ShareButton',
		rule: 'Copiar enlace, copiar texto o compartir (action). Compartir y copiar enlace no van juntos en el mismo bloque.',
		demo: <ShareButton action='link' value='/sobre-nosotros/prensa' />,
	},
	{
		name: 'PlayButton · BigPlayButton',
		rule: 'Reproducir desde cualquier página; el reproductor aparece al cargar una pista.',
		demo: <BigPlayButton className='w-12 text-primary-light' />,
	},
];

export default function ComponentShowcase() {
	return (
		<ul className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,13.75rem),1fr))] gap-4'>
			{SHOWCASE.map((item) => (
				<li key={item.name} className='flex min-w-0 flex-col gap-3 bg-darkgray p-6'>
					<div inert aria-hidden='true'>
						{item.demo}
					</div>
					<span className='font-headline text-sm font-bold uppercase tracking-tighter text-white'>
						{item.name}
					</span>
					<span className='text-sm text-lightgray'>{item.rule}</span>
				</li>
			))}
		</ul>
	);
}
