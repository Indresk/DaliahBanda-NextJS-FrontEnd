import SocialIcons from '@/frontend/assets/svg/Socials';
import StreamingIcons from '@/frontend/assets/svg/AudioStreamingPlatforms';

const ICON_SETS = { social: SocialIcons, streaming: StreamingIcons };

// Icono de una plataforma (redes o streaming), decorativo: el nombre va al lado o en aria-label.
//  icon  { set: 'social' | 'streaming', name } con el nombre de SOCIAL_PLATFORMS / STREAMING_PLATFORMS
export default function PlatformIcon({ icon, className = 'size-4' }) {
	const Icon = ICON_SETS[icon.set];
	return (
		<span aria-hidden='true' className={`inline-flex shrink-0 ${className}`}>
			<Icon icon={icon.name} className='size-full' />
		</span>
	);
}
