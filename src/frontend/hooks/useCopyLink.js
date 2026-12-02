'use client';

import { useEffect, useRef, useState } from 'react';

// Copia un enlace al portapapeles (`copy`; una ruta interna '/discografia/…' se completa con el
// dominio) o un texto sin tocar (`copyText`).
// `copied` queda en true durante `resetMs` para mostrar la confirmación.
export function useCopyLink(resetMs = 2000) {
	const [copied, setCopied] = useState(false);
	const timer = useRef(null);

	useEffect(() => () => clearTimeout(timer.current), []);

	// Copia el texto tal cual (biografías, textos para copiar y pegar)
	async function copyText(text) {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			return false;
		}
		setCopied(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setCopied(false), resetMs);
		return true;
	}

	function copy(url = window.location.href) {
		return copyText(url.startsWith('/') ? `${window.location.origin}${url}` : url);
	}

	return { copied, copy, copyText };
}
