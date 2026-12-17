import Link from 'next/link';
import DaliahLogo from '@/frontend/assets/svg/DaliahLogo';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import EmailUpdatesForm from './EmailUpdatesForm'; // Componente de cliente
import ShareButton from '@/frontend/components/buttons/ShareButton'; // Componente de cliente
import StreamingIcons, {
	SoundCloud,
	Spotify,
	Youtube,
} from '../../../../src/frontend/assets/svg/AudioStreamingPlatforms';
import SocialIcons from '@/frontend/assets/svg/Socials';
import { SOCIAL_PLATFORMS } from '@/shared/constants';
import { STREAMING_PLATFORMS } from '../../../../src/shared/constants';

export default function Footer() {
	return (
		<footer className='bg-black w-full py-14 border-t-0 print:hidden'>
			<div className='flex flex-col lg:mx-10 md:flex-row justify-between items-start md:items-center px-10 gap-12'>
				<div className='max-w-sm'>
					<div className='flex gap-4 items-center'>
						<Link href='/' className='basis-40'>
							<DaliahLogo />
						</Link>
						<p className='font-body text-lightgray text-sm leading-relaxed'>
							Sonido alternativo que fusiona punk rock, pop-punk y metal
							progresivo con la emocionalidad de los 2000.
						</p>
					</div>
				</div>

				<div className='flex gap-4 text-lightgray flex-wrap'>
					<Link
						className='text-sm tracking-widest uppercase hover:text-white transition-all'
						href='/sobre-nosotros/contacto'>
						Contacto
					</Link>
					<a
						className='text-sm tracking-widest uppercase hover:text-white transition-all'
						href='https://assets.daliahbanda.com/documents/press/bio-oficial-2022.pdf'
						target='_blank'>
						Press Kit
					</a>
				</div>
				<EmailUpdatesForm />
			</div>

			<div className='px-10 mt-10 pt-10 lg:mx-10 border-t border-darkgray flex gap-4 justify-between items-center'>
				<p className='text-sm tracking-widest uppercase text-lightgray text-center md:text-left'>
					2018 - Daliah Banda
				</p>
				<div className='flex gap-4 text-primary-light flex-wrap items-center'>
					<ShareButton
						action='share'
						showLabel={false}
						variant='ghost'
						size='noPadding'
						className='h-6 text-primary-light hover:scale-110 hover:text-primary-light'
					/>
					<a
						href='mailto:daliahbanda@gmail.com'
						className='h-6'
						aria-label='Enviar correo a Daliah Banda'>
						<MSOIcon className='cursor-pointer hover:scale-110 transition-transform'>
							mail
						</MSOIcon>
					</a>
					<a
						href='https://www.instagram.com/daliah_banda/'
						target='_blank'
						rel='noopener noreferrer'
						className='h-6 hover:scale-110 transition-transform'>
						<SocialIcons icon={SOCIAL_PLATFORMS.instagram} />
					</a>
					<a
						href='https://www.facebook.com/people/Daliah-Banda/100066621979987'
						target='_blank'
						rel='noopener noreferrer'
						className='h-6 hover:scale-110 transition-transform'>
						<SocialIcons icon={SOCIAL_PLATFORMS.facebook} />
					</a>
					<a
						href='https://www.tiktok.com/@daliah.banda'
						target='_blank'
						rel='noopener noreferrer'
						className='h-6 hover:scale-110 transition-transform'>
						<SocialIcons icon={SOCIAL_PLATFORMS.tiktok} />
					</a>
					<a
						href='https://open.spotify.com/intl-es/artist/4Au3rSGOcVHXd0ufiEbmEZ?si=PKHpkrEyQruV8zuiqdRCmQ'
						target='_blank'
						rel='noopener noreferrer'
						className='h-6 hover:scale-110 transition-transform'>
						<StreamingIcons icon={STREAMING_PLATFORMS.spotify} />
					</a>
					<a
						href='https://www.youtube.com/@daliahbanda'
						target='_blank'
						rel='noopener noreferrer'
						className='h-6 hover:scale-110 transition-transform'>
						<StreamingIcons icon={STREAMING_PLATFORMS.youtube} />
					</a>
					<a
						href='https://soundcloud.com/daliah-banda'
						target='_blank'
						rel='noopener noreferrer'
						className='h-6 hover:scale-110 transition-transform'>
						<StreamingIcons icon={STREAMING_PLATFORMS.soundCloud} />
					</a>
				</div>
			</div>
		</footer>
	);
}
