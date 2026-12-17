import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	// Sequelize y pg se cargan con require en vez de empaquetarse: empaquetados quedan copias
	// distintas por ruta (las clases de una no se reconocen en otra: `literal` deja de funcionar) y
	// cada copia abre su propio pool de conexiones.
	serverExternalPackages: ['sequelize', 'pg', 'pg-hstore'],
	images: {
		remotePatterns: [new URL('https://assets.daliahbanda.com/**')],
	},
	async headers() {
		return [
			{
				source: '/((?!_next|api|dashboard|login|.*\\..*).*)',
				headers: [
					// Navegador: siempre revalida (si no, el banner "en vivo" llega con un ciclo de retraso)
					{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
					{
						key: 'Cloudflare-CDN-Cache-Control',
						value: 'public, max-age=60, stale-while-revalidate=600',
					},
				],
			},
		];
	},
};

// MDX para contenido largo (guías de marca). Con Turbopack los plugins van por nombre (string).
const withMDX = createMDX({
	options: { remarkPlugins: ['remark-gfm'] },
});

export default withMDX(nextConfig);
