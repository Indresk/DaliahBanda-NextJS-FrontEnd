// Mensajes para el `?error=` con el que Auth.js vuelve a /login (pages.signIn y pages.error).
// Google devuelve con el mismo código (OAuthCallbackError) tanto el ingreso cancelado como una falla
// del proveedor, así que comparten mensaje. Cualquier otro código (Configuration, uno desconocido)
// se muestra como falla.
//  label   etiqueta de la caja de error
//  title   frase principal
//  detail  qué pasó y qué hacer
//  retry   texto del botón de ingreso
//  selectAccount  pide a Google que muestre el selector de cuentas en vez de reusar la misma
const LOGIN_ERRORS = {
	AccessDenied: {
		label: 'Sin acceso',
		title: 'Esa cuenta aún no tiene acceso.',
		detail: 'Por ahora solo algunas cuentas pueden ingresar. Prueba con otra cuenta de Google.',
		retry: 'Usar otra cuenta',
		selectAccount: true,
	},
	OAuthCallbackError: {
		label: 'Ingreso no completado',
		title: 'No completaste el ingreso.',
		detail:
			'Se cerró la ventana de Google antes de terminar o algo falló en el camino. Puedes intentarlo de nuevo cuando quieras.',
		retry: 'Intentar de nuevo',
	},
};

const FALLBACK = {
	label: 'Error de conexión',
	title: 'No pudimos iniciar tu sesión.',
	detail: 'Algo falló al hablar con Google. Inténtalo de nuevo en unos minutos.',
	retry: 'Intentar de nuevo',
};

export function loginError(code) {
	if (!code) return null;
	return Object.hasOwn(LOGIN_ERRORS, code) ? LOGIN_ERRORS[code] : FALLBACK;
}
