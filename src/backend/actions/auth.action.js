'use server';

import { signIn, signOut } from '../config/auth';
import { localPath } from '../utils/publicUrl';

// `redirectTo` llega del formulario (SignInButton) con la página a la que volver tras el login
export async function signInAction(formData) {
	const redirectTo = localPath(formData?.get('redirectTo'), undefined);
	await signIn('google', redirectTo ? { redirectTo } : undefined);
}

export async function signOutAction() {
	await signOut();
}
