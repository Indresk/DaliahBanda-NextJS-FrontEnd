'use client';

import {
	signInAction,
	signOutAction,
} from '../../../backend/actions/auth.action';
import { SubmitButton } from './GeneralButton';

// redirectTo  ruta interna a la que volver tras iniciar sesión (si no, la de NextAuth)
export function SignInButton({ children = 'Iniciar sesión', redirectTo, ...props }) {
	return (
		<form action={signInAction} className='contents'>
			{redirectTo && <input type='hidden' name='redirectTo' value={redirectTo} />}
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
