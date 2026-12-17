import Breadcrumb from '@/frontend/components/ui/Breadcrumb';
import { aboutCrumbs } from '../../../_lib/breadcrumbs';
import { getGuide, guideCrumb } from '../../../prensa/_lib/guides';

export default async function GuideBreadcrumb({ params }) {
	const { guia } = await params;
	const guide = getGuide(guia);
	if (!guide) return null;

	return <Breadcrumb items={aboutCrumbs({ guide: guideCrumb(guide) })} />;
}
