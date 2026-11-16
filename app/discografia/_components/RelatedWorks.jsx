import { toRelatedItems } from '../_lib/relatedItems';
import YmalItem from './YmalItem';
import Heading from '@/frontend/components/ui/Heading';

export default function RelatedWorks({ related }) {
	const items = toRelatedItems(related);
	if (!items.length) return null;

	return (
		<section className='bg-darkgray p-6'>
			<Heading size='small' className='mb-4'>
				Otros de nuestros trabajos que podrían interesarte
			</Heading>
			<div className='flex flex-wrap justify-around gap-4'>
				{items.map(({ key, ...item }) => (
					<YmalItem key={key} item={item} />
				))}
			</div>
		</section>
	);
}
