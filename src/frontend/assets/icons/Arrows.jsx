import MSOIcon from '@/frontend/assets/icons/MSOIcon';

// Flechas de Material Symbols para enlaces y navegación. Usarlas en vez de <MSOIcon> directo también
// evita que fonts:icons tome por iconos otros textos del archivo que las usa (p. ej. un tamaño de
// Heading con nombre de icono). Miden 24px como MSOIcon; `className` cambia tamaño, color o movimiento.
//  ArrowForward / ArrowBack     flecha con trazo corto ("Ver guía →", "← Volver")
//  ArrowRightAlt / ArrowLeftAlt flecha larga (botones con `rightArrow`, anterior/siguiente)
export function ArrowForward(props) {
	return <MSOIcon {...props}>arrow_forward</MSOIcon>;
}

export function ArrowBack(props) {
	return <MSOIcon {...props}>arrow_back</MSOIcon>;
}

export function ArrowRightAlt(props) {
	return <MSOIcon {...props}>arrow_right_alt</MSOIcon>;
}

export function ArrowLeftAlt(props) {
	return <MSOIcon {...props}>arrow_left_alt</MSOIcon>;
}
