import Image from '@/frontend/components/ui/FadeImage';
import Link from 'next/link';
import Heading from '@/frontend/components/ui/Heading';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import { ALBUM_TYPE_LABELS } from '@/shared/constants';
import { albumPath } from '@/shared/utils/music';

// Tarjeta del listado de álbumes y sencillos
export default function AlbumCard({ album }) {
	return (
		<Link href={albumPath(album)} className='group flex flex-col gap-3'>
			<Image
				width={album.coverWidth}
				height={album.coverHeight}
				sizes='(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw'
				src={album.coverUrl}
				alt={`Portada de ${album.title}.`}
				className='aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
			/>
			<div>
				<Eyebrow>
					{ALBUM_TYPE_LABELS[album.type]} · {album.releasedAt.slice(0, 4)}
				</Eyebrow>
				<Heading as='h3' size='title' className='text-xl group-hover:underline'>
					{album.title}
				</Heading>
				{album.tagline && <p className='text-sm text-lightgray'>{album.tagline}</p>}
			</div>
		</Link>
	);
}
