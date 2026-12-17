// Formulario de contacto (/sobre-nosotros/contacto) y su bandeja en el dashboard
export const CONTACT = Object.freeze({
	NAME_MAX: 120,
	MESSAGE_MIN: 10,
	MESSAGE_MAX: 3000,
	// Mensajes que acepta un mismo correo dentro de la ventana; los demás se rechazan
	RATE_LIMIT: 3,
	RATE_WINDOW_MS: 60 * 60 * 1000,
	// Campo trampa: oculto para personas, los bots lo llenan y el mensaje se descarta en silencio
	HONEYPOT_FIELD: 'website',
});

export const CONTACT_REASONS = Object.freeze({
	BOOKING: 'booking',
	PRESS: 'press',
	COLLAB: 'collab',
	COMMUNITY: 'community',
});

export const CONTACT_REASON_LABELS = Object.freeze({
	[CONTACT_REASONS.BOOKING]: 'Booking y shows',
	[CONTACT_REASONS.PRESS]: 'Prensa y entrevistas',
	[CONTACT_REASONS.COLLAB]: 'Colaboraciones',
	[CONTACT_REASONS.COMMUNITY]: 'Comunidad y fans',
});

// new = sin leer; read = leído; archived = fuera de la bandeja
export const CONTACT_STATUS = Object.freeze({
	NEW: 'new',
	READ: 'read',
	ARCHIVED: 'archived',
});
