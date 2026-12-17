// Formatos de la fecha del ensayo en hora de Colombia (sin horario de verano: UTC-5 todo el año)
const TIME_ZONE = 'America/Bogota';

const parts = (date, options) =>
	Object.fromEntries(
		new Intl.DateTimeFormat('es-CO', { timeZone: TIME_ZONE, ...options })
			.formatToParts(date)
			.map((part) => [part.type, part.value]),
	);

// "06.12" (día.mes), la fecha grande de la cartelera
export function shortDate(date) {
	const { day, month } = parts(date, { day: '2-digit', month: '2-digit' });
	return `${day}.${month}`;
}

// "domingo 6 de diciembre de 2026" (Guía de estilo: sin coma y en minúscula)
export function longDate(date) {
	const { weekday, day, month, year } = parts(date, {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	});
	return `${weekday} ${day} de ${month} de ${year}`;
}

// "6 de diciembre de 2026"
export function dayDate(date) {
	const { day, month, year } = parts(date, { day: 'numeric', month: 'long', year: 'numeric' });
	return `${day} de ${month} de ${year}`;
}

const time = (date) =>
	new Intl.DateTimeFormat('es-CO', {
		timeZone: TIME_ZONE,
		hour: 'numeric',
		minute: '2-digit',
		hour12: true,
	}).format(date);

// "2:00 – 4:00 p. m." (el sufijo una sola vez si coincide) o "11:00 a. m. – 1:00 p. m."
export function timeRange(start, end) {
	const [from, to] = [time(start), time(end)];
	const suffix = (value) => value.slice(value.indexOf(' '));
	if (suffix(from) === suffix(to)) return `${from.slice(0, from.indexOf(' '))} – ${to}`;
	return `${from} – ${to}`;
}
