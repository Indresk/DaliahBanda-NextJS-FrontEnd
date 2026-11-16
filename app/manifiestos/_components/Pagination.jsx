import Button from '@/frontend/components/buttons/GeneralButton';
import { articlesPagePath } from '@/shared/utils/articles';

// Páginas que se muestran: la primera, la última y las vecinas de la actual
function visiblePages(page, totalPages) {
	const pages = new Set([1, totalPages, page - 1, page, page + 1]);
	return [...pages].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
}

// Paginación con enlaces reales (rastreables); la página 1 es la raíz del listado
export default function Pagination({ page, totalPages, tagSlug = null }) {
	if (totalPages <= 1) return null;

	const pageClass = 'min-w-9 px-3';
	const pages = visiblePages(page, totalPages);

	return (
		<nav aria-label='Paginación' className='flex flex-wrap items-center justify-center gap-2'>
			{page > 1 && (
				<Button href={articlesPagePath(page - 1, tagSlug)} rel='prev' variant='surface' size='sm'>
					← Anterior
				</Button>
			)}
			{pages.map((n, index) => (
				<span key={n} className='contents'>
					{index > 0 && n - pages[index - 1] > 1 && <span aria-hidden='true' className='text-lightgray'>…</span>}
					{n === page ? (
						<span
							aria-current='page'
							className='flex min-w-9 items-center justify-center bg-primary px-3 py-2 font-headline text-sm font-bold uppercase'>
							{n}
						</span>
					) : (
						<Button
							href={articlesPagePath(n, tagSlug)}
							aria-label={`Página ${n}`}
							variant='surface'
							size='sm'
							className={pageClass}>
							{n}
						</Button>
					)}
				</span>
			))}
			{page < totalPages && (
				<Button href={articlesPagePath(page + 1, tagSlug)} rel='next' variant='surface' size='sm'>
					Siguiente →
				</Button>
			)}
		</nav>
	);
}
