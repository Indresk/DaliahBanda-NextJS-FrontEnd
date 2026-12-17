'use client';

import { useEffect } from 'react';

// Al abrir /en-vivo durante una transmisión, baja hasta el reproductor (#targetId). No interviene
// si la URL ya trae otra ancla o si la persona ya se movió por la página. Respeta la preferencia
// de movimiento reducido.
export default function ScrollToLive({ targetId }) {
	useEffect(() => {
		if (window.location.hash || window.scrollY > 0) return;

		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		document
			.getElementById(targetId)
			?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
	}, [targetId]);

	return null;
}
