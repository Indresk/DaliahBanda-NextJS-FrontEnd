import { notFound } from 'next/navigation';
import { getAlbum, getRelatedWorks } from '@/back/services/music.cache';
import { buildMetadata } from '@/frontend/seo/buildMetadata';
import { albumMeta } from '@/frontend/seo/pages/albums.meta';
import JsonLd from '@/frontend/seo/JsonLd';
import { buildBreadcrumbSchema } from '@/frontend/seo/schema/breadcrumb';
import { buildMusicAlbumSchema } from '@/frontend/seo/schema/music';
import { albumsCrumbs } from '../_lib/breadcrumbs';
import BackLink from '../_components/BackLink';
import RelatedWorks from '../_components/RelatedWorks';
import StreamingLinks from '../_components/StreamingLinks';
import TrackList from '../_components/TrackList';
import Heading from '@/frontend/components/ui/Heading';

export async function generateMetadata({ params }) {
	const { album: slug } = await params;
	const album = await getAlbum(slug);

	return album ? buildMetadata(albumMeta(album)) : {};
}

export default async function AlbumPage({ params }) {
	const { album: slug } = await params;
	const album = await getAlbum(slug);
	if (!album) notFound();

	// Sin canción de referencia: se excluye solo el álbum de las sugerencias
	const related = await getRelatedWorks(album.id, null);

	return (
		<section className='albumContainer flex flex-col gap-8'>
			<JsonLd data={buildMusicAlbumSchema(album)} />
			<JsonLd data={buildBreadcrumbSchema(albumsCrumbs(album))} />
			<div className='flex flex-col gap-4'>
				<div className='flex justify-between items-center gap-4 border-b border-white pb-2'>
					<Heading as='h1' size='title' className='md:text-3xl'>
						Escucha el álbum aquí y donde prefieras
					</Heading>
					<BackLink href='/discografia' />
				</div>
				<StreamingLinks links={album.links} />
			</div>
			{album.songs.length > 0 ? (
				<TrackList album={album} />
			) : (
				<p className='text-lightgray'>Pronto habrá canciones disponibles.</p>
			)}
			<RelatedWorks related={related} />
		</section>
	);
}
