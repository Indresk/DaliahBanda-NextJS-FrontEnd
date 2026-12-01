import Image from '@/frontend/components/ui/FadeImage';
import Heading from '@/frontend/components/ui/Heading';

// Barra lateral del álbum (portada, título, frase y "Sobre el álbum"): la comparten el álbum y
// cada una de sus canciones
export default function AlbumSidebar({ album, children }) {
	return (
		<div className=' bg-primary md:basis-1/3'>
			<div className='albumCard basis-full md:min-h-dvh p-6 sticky top-0'>
				<div className='relative w-full aspect-square mb-4 overflow-hidden'>
					<Image
						sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
						src={album.coverUrl}
						alt={`Portada de ${album.title}.`}
						fill
						className='object-cover'
					/>
				</div>
				<Heading className='text-4xl md:text-5xl text-white'>
					{album.title}
				</Heading>
				{album.tagline && (
					<p className='text-2xl mb-10 text-white'>{album.tagline}</p>
				)}
				{album.description && (
					<>
						<Heading as='h3' size='small' className='text-white'>
							Sobre el álbum
						</Heading>
						<p className='text-white/80 whitespace-pre-line'>
							{album.description}
						</p>
					</>
				)}
			</div>
		</div>
	);
}
