import Tag from '@/frontend/components/ui/Tag';
import { articleTagPath } from '@/shared/utils/articles';

// Etiquetas del artículo: enlazan a su página de etiqueta. Con `counts`, muestra cuántos artículos tiene cada una.
export default function TagList({ tags, counts = false, label = 'Etiquetas' }) {
	if (!tags.length) return null;

	return (
		<ul aria-label={label} className='flex flex-wrap gap-2'>
			{tags.map((tag) => (
				<li key={tag.slug}>
					<Tag href={articleTagPath(tag.slug)}>
						{tag.name}
						{counts && <span className='text-lightgray'> - {tag.total}</span>}
					</Tag>
				</li>
			))}
		</ul>
	);
}
