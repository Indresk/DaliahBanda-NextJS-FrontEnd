'use client';

import { useEffect, useRef, useState } from 'react';

// Copia un enlace al portapapeles. Una ruta interna ('/discografia/…') se completa con el dominio.
// `copied` queda en true durante `resetMs` para mostrar la confirmación.
export function useCopyLink(resetMs = 2000) {
	const [copied, setCopied] = useState(false);
	const timer = useRef(null);

	useEffect(() => () => clearTimeout(timer.current), []);

	async function copy(url = window.location.href) {
		const absolute = url.startsWith('/') ? `${window.location.origin}${url}` : url;
		try {
			await navigator.clipboard.writeText(absolute);
		} catch {
			return false;
		}
		setCopied(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setCopied(false), resetMs);
		return true;
	}

	return { copied, copy };
}
