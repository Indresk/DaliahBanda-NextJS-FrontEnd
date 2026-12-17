import { redirect } from 'next/navigation';
import { auth } from '@/back/config/auth';
import { localPath } from '@/back/utils/publicUrl';
import {
	SignInButton,
	SignOutButton,
} from '@/front/components/buttons/AuthButtons';
import Button from '@/frontend/components/buttons/GeneralButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Image from '@/frontend/components/ui/FadeImage';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import { DASHBOARD_ROLES } from '@/shared/constants';
import LoginAlert from './_components/LoginAlert';
import { loginError } from './_lib/errors';

export const metadata = {
	title: 'Iniciar sesión',
	robots: { index: false, follow: false },
};

const PHOTO = {
	src: 'https://assets.daliahbanda.com/images/live/unal/show-randb2/unal-show2-169-v1.jpg',
	alt: 'Daliah Banda tocando en vivo en la Universidad Nacional',
};

// `callbackUrl` lo pone el proxy al pedir una página protegida sin sesión (auth.middleware).
// `error` lo pone Auth.js al volver de un ingreso fallido (pages.signIn / pages.error).
export default async function Login({ searchParams }) {
	const session = await auth();
	const params = await searchParams;
	const callbackUrl = localPath(params.callbackUrl, null);

	// Con sesión y una página pendiente, se vuelve a ella (el proxy decide si tiene permiso)
	if (session?.user && callbackUrl) redirect(callbackUrl);

	return (
		<div className='mx-auto w-full max-w-7xl px-5 pt-6 pb-14 md:px-14'>
			<div className='grid min-h-155 md:grid-cols-2'>
				<figure className='relative min-h-90 overflow-hidden bg-darkgray'>
					<Image
						src={PHOTO.src}
						alt={PHOTO.alt}
						fill
						priority
						sizes='(min-width: 768px) 50vw, 100vw'
						className='object-cover'
					/>
					<figcaption className='absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-b from-transparent to-black/85 px-8 pt-16 pb-8'>
						<span className='font-headline text-2xl font-bold uppercase tracking-tighter text-white'>
							Daliah Banda
						</span>
						<span className='text-sm text-silver'>
							Metalcore · Pop emo punk · Bogotá desde 2018
						</span>
					</figcaption>
				</figure>

				<section
					aria-labelledby='login-title'
					className='flex min-w-0 flex-col justify-center gap-7 bg-darkgray p-7 md:p-16'>
					{session?.user ? (
						<SessionPanel user={session.user} />
					) : (
						<SignInPanel
							error={loginError(params.error)}
							callbackUrl={callbackUrl}
						/>
					)}
				</section>
			</div>
		</div>
	);
}

function SignInPanel({ error, callbackUrl }) {
	return (
		<>
			<div className='flex flex-col gap-5'>
				<div>
					<Eyebrow onSurface>Acceso</Eyebrow>
					<Heading
						id='login-title'
						as='h1'
						size='display'
						subtitle='Con tu cuenta de Google'>
						Inicia <Highlight>sesión</Highlight>
					</Heading>
				</div>
				<p className='text-lg'>
					Por ahora el acceso es solo con Google. Entra con la cuenta que ya
					usas, sin crear otra contraseña.
				</p>
			</div>

			{error && <LoginAlert error={error} />}

			<div className='flex flex-col gap-3'>
				<SignInButton
					redirectTo={callbackUrl ?? undefined}
					selectAccount={error?.selectAccount}
					rightArrow
					fullWidth>
					{error?.retry ?? 'Continuar con Google'}
				</SignInButton>
				<p className='text-sm text-lightgray'>
					Te llevamos a Google y vuelves aquí al terminar.
				</p>
			</div>

			<div className='flex flex-col gap-3 border-t border-white/15 pt-6'>
				<Eyebrow onSurface>¿No puedes ingresar?</Eyebrow>
				<p>Pronto podrás registrarte como miembro de nuestra comunidad.</p>
				<Button
					href='/sobre-nosotros/comunidad'
					variant='textLink'
					size='noPadding'
					rightArrow
					className='self-start text-primary-light'>
					Conoce la comunidad
				</Button>
			</div>
		</>
	);
}

function SessionPanel({ user }) {
	const canUseDashboard = DASHBOARD_ROLES.includes(user.role);

	return (
		<>
			<div className='flex flex-col gap-5'>
				<div>
					<Eyebrow onSurface>Acceso</Eyebrow>
					<Heading
						id='login-title'
						as='h1'
						size='display'
						subtitle='Sesión iniciada'>
						Hola,{' '}
						<Highlight>{user.name?.split(' ')[0] ?? 'de nuevo'}</Highlight>
					</Heading>
				</div>
			</div>

			<div className='flex items-center gap-4'>
				{user.image && (
					// Avatar de Google: dominio externo fuera de remotePatterns
					// eslint-disable-next-line @next/next/no-img-element
					<img
						src={user.image}
						alt=''
						width={56}
						height={56}
						referrerPolicy='no-referrer'
						className='size-14 rounded-full'
					/>
				)}
				<div className='flex min-w-0 flex-col'>
					<span className='font-headline font-bold uppercase tracking-tighter text-white'>
						{user.name}
					</span>
					<span className='truncate text-sm text-lightgray'>{user.email}</span>
				</div>
			</div>

			<div className='flex flex-col gap-3'>
				{canUseDashboard && (
					<Button href='/dashboard' rightArrow fullWidth>
						Ir al dashboard
					</Button>
				)}
				<SignOutButton variant='outline' fullWidth />
			</div>
		</>
	);
}
