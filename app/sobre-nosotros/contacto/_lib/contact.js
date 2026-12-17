import { SOCIAL_PLATFORMS, STREAMING_PLATFORMS } from '@/shared/constants';
import { SITE } from '@/frontend/seo/site';

// Redes que se listan en Contacto, con su icono
//  icon  { set: 'social' | 'streaming', name } para SocialIcons / StreamingIcons
export const CONTACT_SOCIALS = [
	{
		name: 'Instagram',
		url: SITE.social.instagram,
		icon: { set: 'social', name: SOCIAL_PLATFORMS.instagram },
	},
	{
		name: 'TikTok',
		url: SITE.social.tiktok,
		icon: { set: 'social', name: SOCIAL_PLATFORMS.tiktok },
	},
	{
		name: 'Spotify',
		url: SITE.social.spotify,
		icon: { set: 'streaming', name: STREAMING_PLATFORMS.spotify },
	},
	{
		name: 'YouTube',
		url: SITE.social.youtube,
		icon: { set: 'streaming', name: STREAMING_PLATFORMS.youtube },
	},
	{
		name: 'SoundCloud',
		url: SITE.social.soundcloud,
		icon: { set: 'streaming', name: STREAMING_PLATFORMS.soundCloud },
	},
];
