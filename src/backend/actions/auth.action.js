'use server';

import { signIn, signOut } from '../config/auth';
import { localPath } from '../utils/publicUrl';

// Del formulario (SignInButton): `redirectTo` es la página a la que volver tras el login y
// `selectAccount` pide a Google el selector de cuentas
export async function signInAction(formData) {
	const redirectTo = localPath(formData?.get('redirectTo'), undefined);
	const authorizationParams = formData?.get('selectAccount') ? { prompt: 'select_account' } : undefined;
	await signIn('google', redirectTo ? { redirectTo } : undefined, authorizationParams);
}

export async function signOutAction() {
	await signOut();
}
