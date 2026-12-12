import { twMerge } from 'tailwind-merge';
import Button from '@/frontend/components/buttons/GeneralButton';
import Image from '@/frontend/components/ui/FadeImage';
import Heading from '@/frontend/components/ui/Heading';

// Tarjeta destacada sobre fondo primary: imagen 4:3, título, texto y un botón invertido.
//  image     { src, width, height, alt }
//  title     título de la tarjeta (h3)
//  children  texto (puede incluir enlaces)
//  action    { label, href, title? } botón al pie
// El resto de props (aria-*, id…) van a la <section>.
export default function FeatureCard({ image, title, children, action, className, ...props }) {
	return (
		<section className={twMerge('bg-primary px-8 py-14', className)} {...props}>
			<article className='flex flex-col gap-6 h-full'>
				{image && (
					<figure>
						<Image
							width={image.width}
							height={image.height}
							sizes='(min-width: 768px) calc(45vw - 64px), calc(100vw - 64px)'
							className='aspect-4/3 w-full object-cover'
							src={image.src}
							alt={image.alt}
						/>
					</figure>
				)}
				<header className='flex flex-col gap-6 justify-between h-full'>
					<Heading as='h3' size='title'>
						{title}
					</Heading>
					{children && <div className='text-sm'>{children}</div>}
					{action && (
						<Button variant='invert' fullWidth href={action.href} title={action.title}>
							{action.label}
						</Button>
					)}
				</header>
			</article>
		</section>
	);
}
