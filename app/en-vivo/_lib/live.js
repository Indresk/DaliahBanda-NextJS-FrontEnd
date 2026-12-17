import { SOCIAL_PLATFORMS, STREAMING_PLATFORMS } from '@/shared/constants';
import { SITE } from '@/frontend/seo/site';

// Plataformas donde se transmite el ensayo a la vez. Kick es la principal: de ahí vienen el
// reproductor y el estado en vivo (webhook); las demás se enlazan en "También en".
//  icon  { set: 'social' | 'streaming', name } para SocialIcons / StreamingIcons
export const MAIN_PLATFORM = {
	name: 'Kick',
	url: SITE.social.kick,
	icon: { set: 'social', name: SOCIAL_PLATFORMS.kick },
};

export const MIRROR_PLATFORMS = [
	{
		name: 'YouTube',
		url: SITE.social.youtube,
		icon: { set: 'streaming', name: STREAMING_PLATFORMS.youtube },
	},
	{
		name: 'Twitch',
		url: SITE.social.twitch,
		icon: { set: 'social', name: SOCIAL_PLATFORMS.twitch },
	},
	{
		name: 'TikTok',
		url: SITE.social.tiktok,
		icon: { set: 'social', name: SOCIAL_PLATFORMS.tiktok },
	},
];

// "Último live": YouTube guarda los directos completos (Kick los borra con el tiempo)
export const REPLAYS_URL = `${SITE.social.youtube}/streams`;

// Portada fija de la tarjeta "Último live" (por ahora la misma para todos)
export const LAST_LIVE_COVER = {
	src: 'https://assets.daliahbanda.com/images/backstage/backstage-usb5-v1.jpeg',
	alt: 'Daliah Banda en el backstage antes de un show',
};
