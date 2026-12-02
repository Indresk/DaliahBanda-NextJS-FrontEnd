import Breadcrumb from '@/frontend/components/ui/Breadcrumb';
import { aboutCrumbs } from '../../../_lib/breadcrumbs';

export default function PressBreadcrumb() {
	return <Breadcrumb items={aboutCrumbs({ press: true })} />;
}
