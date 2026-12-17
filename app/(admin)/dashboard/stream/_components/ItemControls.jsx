'use client';

import MSOIcon from '@/frontend/assets/icons/MSOIcon';

const iconButton = 'cursor-pointer p-1 text-lightgray hover:text-white disabled:opacity-30';

// Subir, bajar y quitar un elemento del repertorio. Va aparte de SetlistEditor porque
// `pnpm fonts:icons` toma como icono cualquier palabra entre comillas de un archivo con MSOIcon.
export default function ItemControls({ isFirst, isLast, onMove, onRemove }) {
	return (
		<span className='flex gap-1'>
			<button type='button' aria-label='Subir' disabled={isFirst} onClick={() => onMove(-1)} className={iconButton}>
				<MSOIcon className='text-base'>arrow_upward</MSOIcon>
			</button>
			<button type='button' aria-label='Bajar' disabled={isLast} onClick={() => onMove(1)} className={iconButton}>
				<MSOIcon className='text-base'>arrow_downward</MSOIcon>
			</button>
			<button type='button' aria-label='Quitar' onClick={onRemove} className={`${iconButton} text-danger`}>
				<MSOIcon className='text-base'>close</MSOIcon>
			</button>
		</span>
	);
}
