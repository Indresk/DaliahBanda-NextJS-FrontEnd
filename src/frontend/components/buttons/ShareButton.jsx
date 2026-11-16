'use client';

import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import { useCopyLink } from '@/frontend/hooks/useCopyLink';
import Button from './GeneralButton';

// Abre el panel de compartir del dispositivo (navigator.share). Si el navegador no lo tiene, copia
// el enlace y lo confirma. Sin `url` comparte la página actual. Para solo copiar: CopyLinkButton.
export default function ShareButton({ url, title, text, label = 'Compartir', className }) {
	const { copied, copy } = useCopyLink();

	async function handleShare() {
		const target = url ?? window.location.href;
		if (navigator.share) {
			try {
				await navigator.share({
					title: title ?? document.title,
					text:
						text ??
						document.querySelector('meta[name="description"]')?.getAttribute('content') ??
						undefined,
					url: target.startsWith('/') ? `${window.location.origin}${target}` : target,
				});
				return;
			} catch (error) {
				// El usuario cerró el panel: no se copia nada
				if (error?.name === 'AbortError') return;
			}
		}
		await copy(target);
	}

	return (
		<span className='relative inline-flex'>
			<Button
				variant='ghost'
				size='noPadding'
				aria-label={label}
				onClick={handleShare}
				className={className ?? 'h-6 text-primary-light hover:scale-110 hover:text-primary-light'}>
				<MSOIcon>share</MSOIcon>
			</Button>
			<span
				role='status'
				className='absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap text-xs text-primary-light'>
				{copied ? 'Enlace copiado' : ''}
			</span>
		</span>
	);
}
