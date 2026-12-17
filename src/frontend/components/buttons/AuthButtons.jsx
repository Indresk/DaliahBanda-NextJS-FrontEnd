'use client';

import {
	signInAction,
	signOutAction,
} from '../../../backend/actions/auth.action';
import { SubmitButton } from './GeneralButton';

// redirectTo     ruta interna a la que volver tras iniciar sesión (si no, la de NextAuth)
// selectAccount  Google muestra el selector de cuentas en vez de reusar la última (p. ej. tras AccessDenied)
export function SignInButton({ children = 'Iniciar sesión', redirectTo, selectAccount = false, ...props }) {
	return (
		<form action={signInAction} className='contents'>
			{redirectTo && <input type='hidden' name='redirectTo' value={redirectTo} />}
			{selectAccount && <input type='hidden' name='selectAccount' value='1' />}
			<SubmitButton {...props}>{children}</SubmitButton>
		</form>
	);
}

export function SignOutButton({ children = 'Cerrar sesión', ...props }) {
	return (
		<form action={signOutAction} className='contents'>
			<SubmitButton {...props}>{children}</SubmitButton>
		</form>
	);
}
