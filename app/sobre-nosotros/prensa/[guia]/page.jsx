import { notFound } from 'next/navigation';
import ShareButton from '@/frontend/components/buttons/ShareButton';
import PrintButton from '@/frontend/components/buttons/PrintButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import JsonLd from '@/frontend/seo/JsonLd';
import { buildMetadata } from '@/frontend/seo/buildMetadata';
import { guideMeta } from '@/frontend/seo/pages/about.meta';
import { buildBreadcrumbSchema } from '@/frontend/seo/schema/breadcrumb';
import { formatDateOnly } from '@/shared/utils/format';
import { aboutCrumbs } from '../../_lib/breadcrumbs';
import GuideAside from '../_components/guides/GuideAside';
import GuideFooterNav from '../_components/guides/GuideFooterNav';
import { guideComponents } from '../_components/guides/mdxComponents';
import {
	GUIDES,
	getGuide,
	guideCrumb,
	guideNumber,
	guidePath,
	guideTitle,
} from '../_lib/guides';

// Solo existen las guías de GUIDES; cualquier otro slug es 404 y todas se generan al compilar.
// Las internas también: el acceso lo controla el proxy (auth.middleware), no la página.
// PDF = imprimir la página: lo que no va al papel lleva `print:hidden` (header, footer, migas,
// reproductor, botones, índice y navegación final).
export const dynamicParams = false;

export function generateStaticParams() {
	return GUIDES.map((guide) => ({ guia: guide.slug }));
}

export async function generateMetadata({ params }) {
	const guide = getGuide((await params).guia);
	if (!guide) return {};

	return buildMetadata(
		guideMeta({
			title: guideTitle(guide),
			lead: guide.lead,
			path: guidePath(guide),
			internal: guide.internal,
		}),
	);
}

export default async function GuidePage({ params }) {
	const guide = getGuide((await params).guia);
	if (!guide) notFound();

	const { default: Content, sections } = await guide.load();

	return (
		<div className='mx-auto flex max-w-7xl flex-col px-8 py-14 md:px-14'>
			<JsonLd
				data={buildBreadcrumbSchema(aboutCrumbs({ guide: guideCrumb(guide) }))}
			/>

			<header className='flex flex-col gap-5 border-b border-lightgray pb-10'>
				<Eyebrow>
					{`Guía ${guideNumber(guide)} · Actualizada el ${formatDateOnly(guide.updatedAt)}`}
				</Eyebrow>
				<Heading as='h1' size='display'>
					{guide.title} <Highlight>{guide.highlight}</Highlight>
				</Heading>
				<p className='max-w-3xl text-lg'>{guide.lead}</p>
				<div className='flex flex-wrap items-center gap-3 print:hidden'>
					<PrintButton />
					<ShareButton action='link' value={guidePath(guide)} />
				</div>
			</header>

			<div className='grid gap-x-14 lg:grid-cols-[15rem_minmax(0,1fr)] print:block'>
				<GuideAside guide={guide} sections={sections} />
				<article className='flex min-w-0 flex-col gap-5'>
					<Content components={guideComponents} />
					<GuideFooterNav guide={guide} />
				</article>
			</div>
		</div>
	);
}
