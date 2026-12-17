import { redirect } from 'next/navigation';
import { auth } from '@/back/config/auth';
import { localPath } from '@/back/utils/publicUrl';
import {
	SignInButton,
	SignOutButton,
} from '@/front/components/buttons/AuthButtons';

export const metadata = { title: 'Iniciar sesión' };

// `callbackUrl` lo pone el proxy al pedir una página protegida sin sesión (auth.middleware)
export default async function Login({ searchParams }) {
	const session = await auth();
	const callbackUrl = localPath((await searchParams).callbackUrl, null);

	// Con sesión y una página pendiente, se vuelve a ella (el proxy decide si tiene permiso)
	if (session?.user && callbackUrl) redirect(callbackUrl);

	if (!session?.user) {
		return (
			<div>
				<h1>Login view</h1>
				<h1>No has iniciado sesión</h1>
				<SignInButton redirectTo={callbackUrl ?? undefined} />
			</div>
		);
	}

	return (
		<div>
			<h1>Login view</h1>
			<h1>Bienvenido, {session.user.name}</h1>
			<p>Email: {session.user.email}</p>
			{session.user.image && (
				<img
					src={session.user.image}
					alt='User Avatar'
					width={48}
					height={48}
				/>
			)}
			<SignOutButton />
		</div>
	);
}
