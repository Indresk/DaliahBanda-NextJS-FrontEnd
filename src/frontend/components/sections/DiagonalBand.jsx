import Heading from '@/frontend/components/ui/Heading';

// Encabezado de sección en una franja silver inclinada que cruza todo el ancho. El contenido
// (children) va debajo; la franja queda detrás (z-[-1]), así que la sección padre no debe crear un
// fondo opaco propio.
//  title     título (usar <Highlight onLight> para la palabra resaltada: el fondo es claro)
//  subtitle  línea corta bajo el título
//  aside     elemento a la derecha de la franja (p. ej. <DaliahLogo invert={false} />)
export default function DiagonalBand({ title, subtitle, aside, children }) {
	return (
		<section className='relative'>
			<div className='bg-silver p-4 px-14 md:p-18 -rotate-12 flex justify-around items-center scale-120 z-[-1] w-full absolute top-0 left-[0%]'>
				<Heading size='section' subtitle={subtitle} className='text-2xl md:text-5xl text-black'>
					{title}
				</Heading>
				{aside && <div className='basis-30 rotate-12'>{aside}</div>}
			</div>
			<div className='py-15 md:py-23'></div>
			{children}
		</section>
	);
}
