import PlatformIcon from '@/frontend/assets/icons/PlatformIcon';
import { MIRROR_PLATFORMS } from '../_lib/live';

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
