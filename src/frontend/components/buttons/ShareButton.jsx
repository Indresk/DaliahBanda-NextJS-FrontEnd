'use client';

import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import { absoluteUrl, useClipboard } from '@/frontend/hooks/useClipboard';
import Button from './GeneralButton';

// Cada acción: su icono, sus textos por defecto y qué hace con `value`. Los iconos viven aquí
// (archivo con MSOIcon) para que `pnpm fonts:icons` los detecte.
const ACTIONS = {
	// Copia un enlace; una ruta interna se completa con el dominio
	link: { icon: 'link', label: 'Copiar enlace', doneLabel: 'Enlace copiado' },
	// Copia un texto tal cual (biografías, descripciones para medios)
	text: { icon: 'content_copy', label: 'Copiar texto', doneLabel: 'Texto copiado' },
	// Abre el panel de compartir del dispositivo; si no existe, copia el enlace
	share: { icon: 'share', label: 'Compartir', doneLabel: 'Enlace copiado' },
};

// Panel nativo de compartir. Devuelve false si no está disponible o falló (entonces se copia);
// true si se compartió o la persona cerró el panel (no se copia nada).
async function nativeShare({ url, title, description }) {
	if (!navigator.share) return false;
	try {
		await navigator.share({
			title: title ?? document.title,
			text:
				description ??
				document.querySelector('meta[name="description"]')?.getAttribute('content') ??
				undefined,
			url: absoluteUrl(url),
		});
		return true;
	} catch (error) {
		return error?.name === 'AbortError';
	}
}

// Botón de una sola acción (copiar enlace, copiar texto o compartir) que confirma dentro del propio
// botón ("Enlace copiado") y lo anuncia a lectores de pantalla.
//  action               'link' | 'text' | 'share'
//  value                link/share: URL o ruta interna (sin valor = la página actual) · text: el texto
//  label, doneLabel     sustituyen los textos por defecto de la acción
//  showLabel=false      solo el icono (el texto queda como aria-label)
//  title, description   share: datos del panel (por defecto el título y la meta descripción)
//  ...props             pasan al Button (variant, size, fullWidth, className…)
export default function ShareButton({
	action,
	value,
	label,
	doneLabel,
	showLabel = true,
	title,
	description,
	variant = 'outline',
	size = 'xs',
	...props
}) {
	const config = ACTIONS[action];
	const { copied, copy, copyText } = useClipboard();
	const buttonLabel = label ?? config.label;
	const text = copied ? (doneLabel ?? config.doneLabel) : showLabel ? buttonLabel : null;

	async function handleClick() {
		if (action === 'text') return copyText(value);
		if (action === 'share' && (await nativeShare({ url: value, title, description }))) return;
		return copy(value);
	}

	return (
		<Button
			type='button'
			variant={variant}
			size={size}
			aria-label={showLabel ? undefined : buttonLabel}
			onClick={handleClick}
			{...props}>
			<MSOIcon className={text ? '-my-1 text-base leading-none' : undefined}>{config.icon}</MSOIcon>
			<span aria-live='polite' className={text ? undefined : 'sr-only'}>
				{text}
			</span>
		</Button>
	);
}
