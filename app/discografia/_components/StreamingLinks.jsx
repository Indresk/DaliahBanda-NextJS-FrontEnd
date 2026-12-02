import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import { STREAMING_PLATFORMS } from '@/shared/constants';
import StreamingIcons from '@/frontend/assets/svg/AudioStreamingPlatforms';

// Enlaces para escuchar en otras plataformas (no pinta nada si no hay ninguno)
export default function StreamingLinks({ links }) {
	if (!links?.length) return null;

	return (
		<ul className='flex flex-wrap gap-x-6 gap-y-2'>
			{links.map((link) => (
				<li key={link.platform}>
					<a
						href={link.url}
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-primary-light text-sm flex gap-4'>
						<StreamingIcons
							icon={
								STREAMING_PLATFORMS[link.platform] ?? link.platform
							}></StreamingIcons>
						<span>{STREAMING_PLATFORMS[link.platform] ?? link.platform}</span>
					</a>
				</li>
			))}
		</ul>
	);
}
