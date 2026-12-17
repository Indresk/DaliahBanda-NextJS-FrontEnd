import 'server-only';

import config from '../config';

export function publicUrl(path, request) {
	return new URL(path, config.AUTH_URL || request.url);
}

// Ruta interna segura para redirigir (p. ej. el `callbackUrl` del login): solo rutas del propio
// sitio ("/algo"); un dominio externo o "//otro.com" devuelve `fallback` (evita redirecciones abiertas).
export function localPath(value, fallback = '/') {
	return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')
		? value
		: fallback;
}
