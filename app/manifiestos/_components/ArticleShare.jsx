import Button from '@/frontend/components/buttons/GeneralButton';
import ShareButton from '@/frontend/components/buttons/ShareButton';
import Heading from '@/frontend/components/ui/Heading';

// Panel para compartir el artículo en redes sociales, más copiar el enlace
export default function ArticleShare({ url, title }) {
	const encodedUrl = encodeURIComponent(url);
	const encodedTitle = encodeURIComponent(title);
	const networks = [
		{
			name: 'Facebook',
			href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
		},
		{
			name: 'X',
			href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
		},
		{
			name: 'WhatsApp',
			href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
		},
		{
			name: 'Reddit',
			href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
		},
	];

	return (
		<section aria-label='Compartir el artículo' className='flex flex-col gap-3'>
			<Heading size='small' className='text-sm'>
				Compartir
			</Heading>
			<ul className='flex flex-wrap items-center gap-2'>
				{networks.map((network) => (
					<li key={network.name}>
						<Button
							href={network.href}
							target='_blank'
							rel='noopener noreferrer'
							aria-label={`Compartir en ${network.name}`}
							variant='outline'
							size='xs'>
							{network.name}
						</Button>
					</li>
				))}
				<li>
					<ShareButton action='link' value={url} />
				</li>
			</ul>
		</section>
	);
}
