import SocialIcons from '@/frontend/assets/svg/Socials';
import StreamingIcons from '@/frontend/assets/svg/AudioStreamingPlatforms';
import { MIRROR_PLATFORMS } from '../_lib/live';

const ICON_SETS = { social: SocialIcons, streaming: StreamingIcons };

// Icono de una plataforma (decorativo: el nombre va al lado)
export function PlatformIcon({ icon, className = 'size-4' }) {
	const Icon = ICON_SETS[icon.set];
	return (
		<span aria-hidden='true' className={`inline-flex shrink-0 ${className}`}>
			<Icon icon={icon.name} className='size-full' />
		</span>
	);
}

// "También en YouTube · Twitch · TikTok": el ensayo se transmite a la vez en todas.
//  onPrimary  sobre fondo magenta (texto blanco)
export default function PlatformLinks({ onPrimary = false }) {
	return (
		<div
			className={`flex flex-wrap items-center gap-x-5 gap-y-2 font-headline text-xs uppercase tracking-tight ${
				onPrimary ? 'text-white' : 'text-lightgray'
			}`}>
			<span>También en</span>
			<ul className='flex flex-wrap items-center gap-x-5 gap-y-2'>
				{MIRROR_PLATFORMS.map((platform) => (
					<li key={platform.name}>
						<a
							href={platform.url}
							target='_blank'
							rel='noopener noreferrer'
							className={`flex items-center gap-2 transition-colors ${
								onPrimary ? 'hover:text-black' : 'hover:text-primary-light'
							}`}>
							<PlatformIcon icon={platform.icon} />
							{platform.name}
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
