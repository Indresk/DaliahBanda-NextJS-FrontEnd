import Image, { getImageProps } from 'next/image';
import Heading from '@/frontend/components/ui/Heading';

const BRAND_LOGO = {
	// v2: webp estático. La v1 estaba exportada como animación de un cuadro y next/image no
	// optimiza imágenes animadas (servía el original de 1200px para mostrarlo a 240px).
	src: 'https://assets.daliahbanda.com/brand/logos/full/logo-daliah-vector-black-v2.webp',
	width: 1200,
	height: 619,
	alt: 'Logo principal de Daliah Banda en blanco con fondo transparente',
};

// Portada a todo el ancho con degradado oscuro desde la esquina inferior izquierda.
//  image        { src, width, height } para escritorio (≥768px)
//  mobileImage  { src, width, height } para móvil; por defecto la misma
//  alt          texto alternativo de la imagen
//  title        texto del h1
//  logo         true (logo completo de Daliah con el título encajado debajo), false (título como
//               Heading display) o { src, width, height, alt } con otro logo
export default function Hero({
	image,
	mobileImage = image,
	alt,
	title,
	logo = true,
}) {
	const common = { alt, sizes: '100vw', preload: true, fetchPriority: 'high' };

	const {
		props: { srcSet: desktop, sizes: desktopSizes },
	} = getImageProps({ ...common, ...image });

	const {
		props: { srcSet: mobile, alt: imageAlt, ...rest },
	} = getImageProps({ ...common, ...mobileImage });

	const brand = logo === true ? BRAND_LOGO : logo || null;

	return (
		<section className='overflow-hidden'>
			<div className='grid'>
				<div className='[grid-area:1/1] z-1 flex items-end p-4 md:p-6 lg:p-10 bg-linear-to-tr from-black/80 via-black/20 to-transparent'>
					{brand ? (
						<div className='grid'>
							<Image
								width={brand.width}
								height={brand.height}
								sizes='(min-width: 768px) 240px, 160px'
								className='invert w-40 md:w-60 h-auto [grid-area:1/1]'
								src={brand.src}
								alt={brand.alt}
							/>
							{title && (
								<div className='[grid-area:1/1]'>
									<h1 className='text-white uppercase text-[8px] md:text-[11px] pl-22.5 md:pl-33.75 pt-14.25 md:pt-21.5'>
										{title}
									</h1>
								</div>
							)}
						</div>
					) : (
						title && (
							<Heading as='h1' size='display' className='text-white'>
								{title}
							</Heading>
						)
					)}
				</div>
				<picture className='[grid-area:1/1]'>
					<source
						media='(min-width: 768px)'
						srcSet={desktop}
						sizes={desktopSizes}
					/>
					<img
						{...rest}
						srcSet={mobile}
						alt={imageAlt}
						style={{ width: '100%', height: 'auto' }}
					/>
				</picture>
			</div>
		</section>
	);
}
