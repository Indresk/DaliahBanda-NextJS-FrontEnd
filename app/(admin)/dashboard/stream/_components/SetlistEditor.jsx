'use client';

import { useMemo, useState } from 'react';
import Button from '@/frontend/components/buttons/GeneralButton';
import FeedbackMessage from '@/frontend/components/ui/FeedbackMessage';
import Field, { controlClass } from '@/frontend/components/ui/Field';
import Tag from '@/frontend/components/ui/Tag';
import { useFormAction } from '@/frontend/hooks/useFormAction';
import { ALBUM_TYPE_LABELS, SETLIST_ITEM_TYPES, STREAM } from '@/shared/constants';
import { saveStreamSetlist } from '@/back/actions/streamSetlist.actions';
import ItemControls from './ItemControls';

const { SONG, ALBUM } = SETLIST_ITEM_TYPES;
const keyOf = (item) => `${item.type}:${item.id}`;

// Índice del catálogo: "song:12" → { label, published } para pintar la lista y el selector
function indexCatalog(catalog) {
	const index = new Map();
	for (const album of catalog) {
		index.set(keyOf({ type: ALBUM, id: album.id }), {
			label: `${album.title} (${ALBUM_TYPE_LABELS[album.type]} completo)`,
			published: album.active,
		});
		for (const song of album.songs) {
			index.set(keyOf({ type: SONG, id: song.id }), {
				label: `${song.title} · ${album.title}`,
				published: song.active && album.active,
			});
		}
	}
	return index;
}

// Repertorio del próximo ensayo (/en-vivo): texto introductorio y canciones o álbumes en orden.
// Se guarda todo junto; los elementos viajan como JSON en un campo oculto.
//  setlist  { intro, items: [{ type, id }], catalog: [{ id, title, type, active, songs }] }
export default function SetlistEditor({ setlist }) {
	const [items, setItems] = useState(setlist.items);
	const [selected, setSelected] = useState('');
	const { state, pending, handleSubmit } = useFormAction(saveStreamSetlist);
	const index = useMemo(() => indexCatalog(setlist.catalog), [setlist.catalog]);

	const chosen = new Set(items.map(keyOf));
	const isFull = items.length >= STREAM.SETLIST_MAX_ITEMS;

	function addSelected() {
		if (!selected || chosen.has(selected) || isFull) return;
		const [type, id] = selected.split(':');
		setItems((current) => [...current, { type, id: Number(id) }]);
		setSelected('');
	}

	function move(position, step) {
		setItems((current) => {
			const next = [...current];
			const target = position + step;
			[next[position], next[target]] = [next[target], next[position]];
			return next;
		});
	}

	function remove(position) {
		setItems((current) => current.filter((_, i) => i !== position));
	}

	return (
		<form onSubmit={handleSubmit} className='flex flex-col gap-6'>
			<input
				type='hidden'
				name='items'
				value={JSON.stringify(items.map(({ type, id }) => ({ type, id })))}
			/>

			<Field
				label='Texto antes de las canciones'
				htmlFor='setlist-intro'
				hint={`Hasta ${STREAM.SETLIST_INTRO_MAX} caracteres. Va en "Lo que vamos a tocar", después de la fecha del ensayo.`}>
				<textarea
					id='setlist-intro'
					name='intro'
					required
					rows={3}
					maxLength={STREAM.SETLIST_INTRO_MAX}
					defaultValue={setlist.intro}
					className={controlClass}
				/>
			</Field>

			<div className='flex flex-col gap-3'>
				<span className='text-sm text-lightgray'>
					{`Canciones y álbumes (${items.length}/${STREAM.SETLIST_MAX_ITEMS}). En el sitio enlazan a su página en Discografía.`}
				</span>

				{items.length === 0 ? (
					<p className='text-sm text-lightgray'>Aún no hay nada en el repertorio.</p>
				) : (
					<ol className='flex flex-col'>
						{items.map((item, position) => {
							const info = index.get(keyOf(item));

							return (
								<li
									key={keyOf(item)}
									className='flex flex-wrap items-center gap-3 border-t border-black py-2'>
									<span className='w-6 text-primary-light'>{position + 1}</span>
									<span className='min-w-0 flex-1'>{info?.label ?? 'Elemento eliminado'}</span>
									{info && !info.published && <Tag tone='warning'>No publicado</Tag>}
									<ItemControls
										isFirst={position === 0}
										isLast={position === items.length - 1}
										onMove={(step) => move(position, step)}
										onRemove={() => remove(position)}
									/>
								</li>
							);
						})}
					</ol>
				)}

				<div className='flex flex-wrap items-end gap-3'>
					<Field label='Añadir canción o álbum' htmlFor='setlist-add' className='min-w-64 flex-1'>
						<select
							id='setlist-add'
							value={selected}
							disabled={isFull}
							onChange={(event) => setSelected(event.target.value)}
							className={controlClass}>
							<option value=''>{isFull ? 'Repertorio completo' : 'Elegir…'}</option>
							{setlist.catalog.map((album) => (
								<optgroup key={album.id} label={album.title}>
									{[{ type: ALBUM, id: album.id }, ...album.songs.map((song) => ({ type: SONG, id: song.id }))].map(
										(option) => {
											const key = keyOf(option);
											const info = index.get(key);
											return (
												<option key={key} value={key} disabled={chosen.has(key)}>
													{`${info.label}${info.published ? '' : ' (no publicado)'}`}
												</option>
											);
										},
									)}
								</optgroup>
							))}
						</select>
					</Field>
					<Button
						type='button'
						size='sm'
						variant={!selected || isFull ? 'disabled' : 'secondary'}
						onClick={addSelected}>
						Añadir
					</Button>
				</div>
				<p className='text-xs text-lightgray'>
					Lo no publicado se guarda, pero no aparece en /en-vivo hasta que se publique.
				</p>
			</div>

			<div className='flex items-center gap-4'>
				<Button type='submit' size='sm' variant={pending ? 'disabled' : 'primary'}>
					Guardar repertorio
				</Button>
				<FeedbackMessage result={state} />
			</div>
		</form>
	);
}
