import 'server-only';

import { NextResponse } from 'next/server';
import UserService from '../services/user.service';
import {
	DASHBOARD_ROLES,
	USER_QUERY_FIELDS,
	USER_ROLES,
	USER_UPDATABLE_FIELDS,
} from '../../shared/constants';
import { internalRequestWrapper } from '../utils/internalRequestWrapper';
import AllowedEmailsService from '../services/allowedEmails.service';
import { publicUrl } from '../utils/publicUrl';

// Rutas solo para DASHBOARD_ROLES (la ruta y todo lo que cuelga de ella). Cada una debe estar
// también en el `matcher` de proxy.js, o el proxy no llega a ejecutarse en ella.
const PROTECTED_PATHS = ['/dashboard', '/sobre-nosotros/prensa/guia-web'];

const isProtected = (pathname) =>
	PROTECTED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));

export default function authMiddleware(middleware) {
	return async (request, event) => {
		const { pathname } = request.nextUrl;
		if (!isProtected(pathname)) {
			return NextResponse.next();
		}

		const session = request.auth;
		if (!session?.user) {
			// Tras iniciar sesión vuelve a la página que pidió (ver app/(admin)/login)
			const login = publicUrl('/login', request);
			login.searchParams.set('callbackUrl', pathname);
			return NextResponse.redirect(login);
		}

		if (!DASHBOARD_ROLES.includes(session.user.role)) {
			return NextResponse.redirect(publicUrl('/', request));
		}

		return middleware(request, event);
	};
}

export const callbacks = {
	signIn: async ({ user, profile }) => {
		const emailValidated = await internalRequestWrapper(
			AllowedEmailsService.verifyEmail,
			[profile.email],
		);

		return emailValidated === true;
		// return true;
	},
	jwt: async ({ token, user }) => {
		if (user) {
			const dbUser = await internalRequestWrapper(UserService.findOneBy, [
				USER_QUERY_FIELDS.EMAIL,
				user.email,
			]);

			if (!dbUser) {
				await internalRequestWrapper(UserService.create, [
					user.email,
					USER_ROLES.USER,
				]);
			}

			if (dbUser && dbUser.googleId === null) {
				await internalRequestWrapper(UserService.update, [
					dbUser.id,
					USER_UPDATABLE_FIELDS.GOOGLEID,
					user.id,
				]);
			}

			token.role = dbUser?.role || USER_ROLES.USER;
		}
		return token;
	},
	session: async ({ session, token }) => {
		if (session.user) {
			session.user.role = token.role;
		}
		return session;
	},
};
