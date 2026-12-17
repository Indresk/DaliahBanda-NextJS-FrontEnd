import Link from 'next/link';
import { twMerge } from 'tailwind-merge';
import MSOIcon from '@/frontend/assets/icons/MSOIcon';
import Heading from '@/frontend/components/ui/Heading';
import * as blocks from './GuideBlocks';
import Tag from '@/frontend/components/ui/Tag';
import ComponentShowcase from './ComponentShowcase';
import IconSample, { IconNote } from './IconSample';
import LockIcon from '@/frontend/assets/icons/LockIcon';
import { isInternalGuideHref } from '../../_lib/guides';

// Cómo se pinta el markdown de las guías (se pasa como `components` al MDX, no es global).
// Los ### del MDX son h3: el h1 es el título de la página y el h2 lo pone <Section>.
export const guideComponents = {
	...blocks,
	IconSample,
	IconNote,
	ComponentShowcase,
	Tag,
	h3: ({ children }) => (
		<Heading as='h3' size='small' className='mt-4'>
			{children}
		</Heading>
	),
	p: ({ children }) => <p className='max-w-3xl'>{children}</p>,
	strong: ({ children }) => <strong className='font-bold text-white'>{children}</strong>,
	code: ({ children }) => (
		<code className='bg-darkgray px-1 font-mono text-[0.875em] text-primary-ultra-light'>
			{children}
		</code>
	),
	a: ({ href = '', children }) =>
		href.startsWith('/') || href.startsWith('#') ? (
			<Link href={href} className='text-primary-light underline-offset-4 hover:underline'>
				{children}
				{isInternalGuideHref(href) && <LockIcon className='ml-1 text-primary-light' />}
			</Link>
		) : (
			<a
				href={href}
				target='_blank'
				rel='noopener'
				className='text-primary-light underline-offset-4 hover:underline'>
				{children}
			</a>
		),
	blockquote: ({ children }) => (
		<blockquote className='max-w-3xl border-l-2 border-primary pl-3'>
			{children}
		</blockquote>
	),
	// Las listas de tareas (`- [ ]`) son checklists: filas con un check, sin viñeta
	ul: ({ className, children }) => (
		<ul
			className={twMerge(
				'flex max-w-3xl list-disc flex-col gap-2 pl-5 marker:text-primary-light',
				className?.includes('contains-task-list') && 'list-none gap-0 pl-0',
			)}>
			{children}
		</ul>
	),
	ol: ({ children }) => (
		<ol className='flex max-w-3xl list-decimal flex-col gap-2 pl-5 marker:font-headline marker:text-primary-light'>
			{children}
		</ol>
	),
	li: ({ className, children }) => (
		<li
			className={
				className?.includes('task-list-item')
					? 'flex items-start gap-3 border-b border-darkgray py-3'
					: undefined
			}>
			{children}
		</li>
	),
	input: ({ type, ...props }) =>
		type === 'checkbox' ? (
			<MSOIcon className='shrink-0 text-primary-light'>check</MSOIcon>
		) : (
			<input type={type} {...props} />
		),
	table: ({ children }) => (
		<div className='overflow-x-auto'>
			<table className='w-full border-collapse text-sm'>{children}</table>
		</div>
	),
	th: ({ children }) => (
		<th className='border-b border-lightgray py-2 pr-3 text-left font-headline text-xs font-normal uppercase text-lightgray'>
			{children}
		</th>
	),
	td: ({ children }) => (
		<td className='border-b border-darkgray py-3 pr-3 align-top'>{children}</td>
	),
};
