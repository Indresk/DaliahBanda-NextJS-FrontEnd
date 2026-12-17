import MSOIcon from '@/frontend/assets/icons/MSOIcon';

const variants = {
	play: {
		icon: 'play_arrow',
		copy: 'Escuchar',
	},
	stems: {
		icon: 'library_music',
		copy: 'Stems',
	},
	score: {
		icon: 'audio_file',
		copy: 'Partituras',
	},
	lyrics: {
		icon: 'lyrics',
		copy: 'Letra y acordes',
	},
	// Solo copia el enlace (el panel de compartir del dispositivo es ShareButton action='share')
	link: {
		icon: 'link',
		copy: 'Copiar enlace',
		done: 'Enlace copiado',
	},
};

// Icono + etiqueta de una acción de canción. Con la prop de confirmación activa, la etiqueta cambia
// por el texto de confirmación de la variante ("Enlace copiado") en el mismo sitio, como el resto de
// botones de copiar.
export default function SongOptions({
	lastChild = false,
	variant = 'play',
	done = false,
	className = '',
	...props
}) {
	const current = variants[variant];

	const classes = [
		'group flex border-primary  gap-2 items-center cursor-pointer',
		lastChild ? '' : 'pr-2 mr-2 border-r-2',
		className,
	]
		.filter(Boolean)
		.join(' ');

	return (
		<span className={classes} {...props}>
			<MSOIcon className='cursor-pointer group-hover:scale-110 transition-transform h-6 text-primary-light'>
				{current.icon}
			</MSOIcon>
			<span
				aria-live={current.done ? 'polite' : undefined}
				className='tracking-tighter font-headline uppercase text-[12px]'>
				{done && current.done ? current.done : current.copy}
			</span>
		</span>
	);
}
