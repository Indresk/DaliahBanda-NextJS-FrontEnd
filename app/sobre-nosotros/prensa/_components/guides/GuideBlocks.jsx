import DaliahLogo, {
	DaliahLogoCompleto,
	LOGO_COMPLETO_SRC,
	LOGO_SRC,
} from '@/frontend/assets/svg/DaliahLogo';
import Button from '@/frontend/components/buttons/GeneralButton';
import Eyebrow from '@/frontend/components/ui/Eyebrow';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import Tag from '@/frontend/components/ui/Tag';

// Bloques que las guías (MDX) usan además del markdown. Los datos (textos, colores) se escriben en
// el MDX; aquí solo está cómo se pintan.

const ttl = 'font-headline font-bold uppercase tracking-tighter text-white';

// Sección numerada de una guía. `id` es el ancla del índice lateral.
export function Section({ id, n, title, children }) {
	return (
		<section
			id={id}
			className='flex scroll-mt-8 flex-col gap-5 border-b border-darkgray last:border-b-0 py-14'>
			<span className='font-headline text-sm font-bold text-primary-light'>
				{n}
			</span>
			<Heading size='title'>{title}</Heading>
			{children}
		</section>
	);
}

export function PreCopy({ children }) {
	return (
		<div className='flex scroll-mt-8 flex-col gap-5 pt-14'>{children}</div>
	);
}

// Rejilla de tarjetas (ideas, principios)
export function Cards({ children }) {
	return (
		<div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>{children}</div>
	);
}

export function Card({ title, children }) {
	return (
		<div className='flex min-w-0 flex-col gap-3 bg-darkgray p-6'>
			<span className={`${ttl} text-lg`}>{title}</span>
			<span className='text-sm text-lightgray'>{children}</span>
		</div>
	);
}

const LOGOS = {
	emblema: { Logo: DaliahLogo, src: LOGO_SRC, size: 'w-1/4' },
	completo: { Logo: DaliahLogoCompleto, src: LOGO_COMPLETO_SRC, size: 'w-3/5' },
};

// Tarjetas de los logos oficiales con su vista previa y la descarga del SVG.
//  logo  'emblema' | 'completo'
export function LogoCards({ children }) {
	return <div className='grid gap-4 lg:grid-cols-2'>{children}</div>;
}

export function LogoCard({ logo, title, minimum, children }) {
	const { Logo, src, size } = LOGOS[logo];

	return (
		<article className='flex flex-col gap-3 bg-darkgray p-6'>
			<div className='flex aspect-video items-center justify-center bg-black'>
				<Logo className={`h-auto ${size}`} />
			</div>
			<Heading as='h4' size='small'>
				{title}
			</Heading>
			{/* div y no p: si el texto va en su propia línea dentro del MDX, llega ya como <p> */}
			<div className='text-sm text-lightgray'>{children}</div>
			<p className='text-sm'>Mínimo: {minimum}</p>
			<div>
				<Button
					href={src}
					variant='secondary'
					size='xs'
					target='_blank'
					rel='noopener'
					download>
					Descargar SVG
				</Button>
			</div>
		</article>
	);
}

// Muestras de color.
//  colors  [{ name, hex, rgb?, cmyk, pantone?, role, ink: 'white' | 'black' }]
//          `ink` es el color del nombre sobre la muestra
export function ColorSwatches({ colors }) {
	return (
		<ul className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
			{colors.map((color) => (
				<li
					key={color.hex}
					className='flex min-w-0 flex-col h-full bg-darkgray'>
					<div
						className={`flex aspect-3/2 items-end p-3 font-headline font-bold uppercase tracking-tighter outline outline-darkgray -outline-offset-1 ${
							color.ink === 'black' ? 'text-black' : 'text-white'
						}`}
						style={{ backgroundColor: color.hex }}>
						{color.name}
					</div>
					<dl className='grid grid-cols-[auto_1fr] gap-x-3 gap-y-1  p-3 text-xs'>
						<dt className='text-lightgray'>HEX</dt>
						<dd className='text-white'>{color.hex}</dd>
						{color.rgb && (
							<>
								<dt className='text-lightgray'>RGB</dt>
								<dd className='text-white'>{color.rgb}</dd>
							</>
						)}
						<dt className='text-lightgray'>CMYK</dt>
						<dd className='text-white'>{color.cmyk}</dd>
						{color.pantone && (
							<>
								<dt className='text-lightgray'>Pantone</dt>
								<dd className='text-white'>{color.pantone}</dd>
							</>
						)}
						<dt className='text-lightgray'>Rol</dt>
						<dd className='text-white'>{color.role}</dd>
					</dl>
				</li>
			))}
		</ul>
	);
}

// Ejemplo de la banda diagonal plata detrás de un título
export function DiagonalSample() {
	return (
		<div
			aria-hidden='true'
			className='relative flex h-60 items-center overflow-hidden bg-black'>
			<div className='absolute flex items-center justify-center inset-x-[-10%] top-1/2 h-28 -translate-y-1/2 -rotate-12 bg-silver'>
				<Heading as='p' className='text-black'>
					Integrantes <Highlight onLight>de la banda</Highlight>
				</Heading>
			</div>
		</div>
	);
}

// Proporción de color de referencia: negro 70 %, gris y fotos 20 %, magenta 10 %
export function ColorProportion() {
	return (
		<div
			className='flex h-12 text-xs'
			role='img'
			aria-label='Negro 70 %, gris y fotos 20 %, magenta 10 %'>
			<div className='flex grow-70 basis-0 items-center bg-black pl-3 outline outline-darkgray -outline-offset-1'>
				Negro 70 %
			</div>
			<div className='flex grow-20 basis-0 items-center bg-darkgray pl-3'>
				Gris y fotos 20 %
			</div>
			<div className='flex grow-10 basis-0 items-center bg-primary pl-2 text-white'>
				10 %
			</div>
		</div>
	);
}

// Muestras de las dos familias tipográficas
export function TypeSpecimens() {
	return (
		<div className='grid gap-4 md:grid-cols-2'>
			<div className='flex flex-col gap-3 bg-darkgray p-6'>
				<span className='text-sm text-lightgray'>
					Space Grotesk · Bold 700 / Regular 400
				</span>
				<span className={`${ttl} text-6xl leading-none`}>Aa</span>
				<span className={`${ttl} text-lg`}>Títulos y etiquetas</span>
			</div>
			<div className='flex flex-col gap-3 bg-darkgray p-6'>
				<span className='text-sm text-lightgray'>
					Manrope · Regular 400 / Bold 700
				</span>
				<span className='text-6xl leading-none text-white'>Aa</span>
				<span className='text-lg'>Texto corrido y descripciones</span>
			</div>
		</div>
	);
}

// ---------------------------------------------------------------------------------------------
// Guía de estilo y Guía web

// Columnas mínimas de Grid: cuantas quepan de ese ancho (en móvil, una)
const GRID_MIN = {
	xs: 'grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-2',
	sm: 'grid-cols-[repeat(auto-fit,minmax(min(100%,13.75rem),1fr))] gap-4',
	md: 'grid-cols-[repeat(auto-fit,minmax(min(100%,18.75rem),1fr))] gap-4',
};

// Rejilla flexible para tarjetas.  min  'xs' | 'sm' | 'md'
export function Grid({ min = 'sm', children }) {
	return <div className={`grid ${GRID_MIN[min]}`}>{children}</div>;
}

// Fila de elementos en línea (etiquetas, botones)
export function Row({ children }) {
	return <div className='flex flex-wrap items-center gap-2'>{children}</div>;
}

// Nota secundaria (texto pequeño en gris)
export function Meta({ children }) {
	return <div className='max-w-3xl text-sm text-lightgray'>{children}</div>;
}

// Panel de aviso. `eyebrow` (etiqueta) o `title` (título); tone 'surface' (gris) | 'primary' (magenta)
export function Panel({ eyebrow, title, tone = 'surface', children }) {
	const isPrimary = tone === 'primary';

	return (
		<div
			className={`flex min-w-0 flex-col gap-2 p-6 ${isPrimary ? 'bg-primary text-white' : 'bg-darkgray'}`}>
			{eyebrow && <Eyebrow onSurface={!isPrimary}>{eyebrow}</Eyebrow>}
			{title && <span className={`${ttl} text-lg`}>{title}</span>}
			{children}
		</div>
	);
}

// Rasgo de la voz: qué somos, qué no y cómo suena
export function Trait({ title, not, quote, children }) {
	return (
		<div className='flex min-w-0 flex-col gap-3 bg-darkgray p-6'>
			<span className={`${ttl} text-lg`}>{title}</span>
			<span className='text-sm'>{children}</span>
			<span className='text-sm text-lightgray'>{not}</span>
			<span className='text-primary-light'>{quote}</span>
		</div>
	);
}

// Ejemplo de formato: etiqueta, el ejemplo destacado y la regla. El ejemplo va sin mayúsculas
// (a diferencia de los títulos): muestra cómo se escribe ("sábado 14 de marzo").
export function Example({ label, rule, children }) {
	return (
		<div className='flex min-w-0 flex-col gap-2 bg-darkgray p-6'>
			<span className='text-sm text-lightgray'>{label}</span>
			<span className='font-headline text-lg font-bold tracking-tighter text-white'>
				{children}
			</span>
			{rule && <span className='text-xs text-lightgray'>{rule}</span>}
		</div>
	);
}

// Tipo de pieza (comunicado, flyer…): su nombre y las reglas en markdown
export function Piece({ title, children }) {
	return (
		<div className='flex min-w-0 flex-col gap-3 bg-darkgray p-6 text-sm'>
			<Eyebrow onSurface>{title}</Eyebrow>
			{children}
		</div>
	);
}

// Resalta columnas de una tabla markdown (las clases deben ser literales para Tailwind)
//  strong  columna en blanco (1 o 2) · struck  columna tachada en gris ("no escribas")
const STRONG_COL = {
	1: '[&_td:nth-child(1)]:text-white',
	2: '[&_td:nth-child(2)]:text-white',
};
const STRUCK_COL = {
	2: '[&_td:nth-child(2)]:text-lightgray [&_td:nth-child(2)]:line-through',
};

export function TableStyle({ strong = 1, struck, children }) {
	return (
		<div className={`${STRONG_COL[strong] ?? ''} ${STRUCK_COL[struck] ?? ''}`}>
			{children}
		</div>
	);
}

// Escala de espaciado con una barra del ancho real de cada paso
//  steps  [{ token, px, use }]
export function SpacingScale({ steps }) {
	return (
		<ul className='flex flex-col'>
			{steps.map((step) => (
				<li
					key={step.token}
					className='flex items-center gap-3 border-b border-darkgray py-3 text-sm'>
					<span className='w-28 shrink-0 text-lightgray'>{`${step.token} · ${step.px}`}</span>
					<span
						aria-hidden='true'
						className='h-4 shrink-0 bg-primary'
						style={{ width: step.px }}
					/>
					<span className='text-lightgray'>{step.use}</span>
				</li>
			))}
		</ul>
	);
}

// Muestra de una superficie del sitio.  tone  'page' | 'surface' | 'primary' | 'silver'
const SURFACES = {
	page: 'bg-black outline outline-darkgray -outline-offset-1',
	surface: 'bg-darkgray',
	primary: 'bg-primary text-white',
	silver: 'bg-silver text-black',
};

export function Surface({ tone, title, children }) {
	return (
		<div
			className={`flex min-h-24 min-w-0 flex-col justify-end gap-1 p-4 text-sm ${SURFACES[tone]}`}>
			<span
				className={`${ttl} text-sm ${tone === 'silver' ? 'text-black' : ''}`}>
				{title}
			</span>
			<span
				className={
					tone === 'page' || tone === 'surface' ? 'text-lightgray' : undefined
				}>
				{children}
			</span>
		</div>
	);
}

// Variante de botón con una muestra real (inerte) y cuándo usarla
export function ButtonSpecimens({ children }) {
	return <div className='flex flex-col'>{children}</div>;
}

export function ButtonSpecimen({
	variant,
	label,
	rightArrow = false,
	children,
}) {
	const onPrimary = variant === 'invert';
	const size =
		variant === 'textLink'
			? 'noPadding'
			: variant === 'primary' || variant === 'secondary' || onPrimary
				? 'md'
				: 'sm';

	return (
		<div
			className={`flex flex-wrap items-center justify-between gap-3 border-b border-darkgray py-3 ${onPrimary ? 'bg-primary px-4' : ''}`}>
			<div inert aria-hidden='true'>
				<Button
					variant={variant}
					size={size}
					rightArrow={rightArrow}
					tabIndex={-1}>
					{label}
				</Button>
			</div>
			<span
				className={`max-w-md text-sm ${onPrimary ? 'text-white' : 'text-lightgray'}`}>
				{children}
			</span>
		</div>
	);
}

// Mensaje de la interfaz: tipo (etiqueta de estado), el ejemplo y su formato
export function Message({ tone, label, format, children }) {
	return (
		<div className='flex min-w-0 flex-col items-start gap-3 bg-darkgray p-6'>
			<Tag tone={tone}>{label}</Tag>
			<span>{children}</span>
			{format && <span className='text-xs text-lightgray'>{format}</span>}
		</div>
	);
}
