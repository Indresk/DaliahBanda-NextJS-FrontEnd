import Image from '@/frontend/components/ui/FadeImage';
import Link from 'next/link';
import { buildMetadata } from '@/frontend/seo/buildMetadata';
import { aboutMeta } from '@/frontend/seo/pages/about.meta';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import Button from '@/frontend/components/buttons/GeneralButton';
import Eyebrow from '../../src/frontend/components/ui/Eyebrow';

export const metadata = buildMetadata(aboutMeta);

// Imágenes de grupo (ya publicadas en assets)
const GROUP_IMAGES = [
	{
		url: 'https://assets.daliahbanda.com/images/live/unal/show-randb3/unal-postentrevista-3-v1.jpg',
		alt: 'Toda la banda posando durante la entrevista después de la tercera edición del Rock and Blend.',
		className: 'md:col-span-2 aspect-video',
	},
	{
		url: 'https://assets.daliahbanda.com/images/backstage/backstage-usb2-v1.jpg',
		alt: 'Daliah Banda posando en los camerinos de la Universidad San Buenaventura en Bogotá.',
		className: 'aspect-square',
	},
	{
		url: 'https://assets.daliahbanda.com/images/live/cambridge/cambridge-p2p-v1.jpg',
		alt: 'Silvia y Mike de Daliah Banda durante presentación en vivo en el colegio Cambridge en Bogotá.',
		className: 'aspect-square',
	},
];

const headline = 'tracking-tighter font-headline uppercase font-bold';

export default function AboutUs() {
	return (
		<div className='flex flex-col gap-14 px-8 py-14 md:px-14'>
			<section className='flex flex-col gap-6'>
				<Heading as='h1' size='display' subtitle='Desde 2018, Bogotá Colombia'>
					Sobre nosotros
				</Heading>
			</section>

			<section className='flex flex-col md:flex-row gap-6 '>
				<div className='relative aspect-square w-full basis-1/2'>
					<Image
						fill
						sizes='(min-width: 768px) 50vw, 100vw'
						src='https://assets.daliahbanda.com/images/live/unal/show-randb3/unal-postentrevista-3-v1.jpg'
						alt='Toda la banda posando durante la entrevista después de la tercera edición del Rock and Blend.'
					/>
				</div>

				<div className='flex max-w-3xl flex-col justify-center gap-6 md:pl-18 basis-1/2'>
					<Heading>¿Quiénes somos?</Heading>
					<p>
						Somos una agrupación musical <strong>colombiana</strong> con más de
						ocho años de trayectoria en la escena alternativa. Nuestra propuesta
						nace del punk rock y el pop punk clásico, integrando la complejidad
						del metal progresivo para crear un sonido energético y
						contemporáneo.
					</p>
					<p>
						En nuestras letras abordamos temáticas{' '}
						<strong>emocionales, sociales y políticas</strong>, invitando a la
						reflexión personal y colectiva.
					</p>
				</div>
			</section>

			<section className='flex flex-col-reverse md:flex-row gap-6'>
				<div className='flex max-w-3xl flex-col justify-center gap-6 lg:pr-18 basis-1/2'>
					<div>
						<Eyebrow>Cómo nos conocimos</Eyebrow>
						<Heading>
							Amigos antes que <Highlight>banda</Highlight>
						</Heading>
					</div>
					<p>
						Daliah nació en marzo de 2018, en la época universitaria de todos.
						Somos un grupo de <strong>jóvenes</strong> y la mayoría venimos de
						la <strong>Universidad Nacional</strong>.
					</p>
					<p>
						Somos muy buenos amigos, casi una familia. Nos gusta apoyarnos por
						dentro, y eso se exterioriza en las canciones: lo que pasa en el
						ensayo se escucha en el escenario.
					</p>
				</div>
				<div className='relative aspect-square w-full basis-1/2'>
					<Image
						fill
						sizes='(min-width: 768px) 50vw, 100vw'
						src='https://assets.daliahbanda.com/images/backstage/backstage-usb6-v1.jpeg'
						alt='Silvia y Nico tomando jugo despues del evento en la Universidad San Buenaventura'
					/>
				</div>
			</section>

			<section className='flex max-w-3xl flex-col gap-6'>
				<div>
					<Heading>
						Estilo musical e <Highlight>influencias</Highlight>{' '}
					</Heading>

					<h3 className='font-headline text-sm uppercase tracking-tighter text-lightgray'>
						Metalcore, Pop Emo Punk y Rock Alternativo
					</h3>
				</div>
				<p>
					Nuestro sonido como Daliah se mueve entre el metalcore moderno, el
					<strong> pop emo punk</strong> y el rock alternativo, con influencias
					del punk rock de los 90 y 2000 y el metal progresivo de décadas
					posteriores.
				</p>
				<p>
					De ahí que nuestras canciones sean tan melódicas, intensas y
					<strong> cargadas de energía</strong>, con estructuras dinámicas y una
					fuerte identidad <strong>emocional</strong>.
				</p>
			</section>

			<section className='flex flex-col gap-4 bg-darkgray p-6 md:p-10'>
				<Heading size='title'>
					Conoce a los <Highlight>integrantes</Highlight>{' '}
				</Heading>
				<p>
					Conoce a quienes forman Daliah hoy y la historia de las personas que
					han pasado por la banda desde 2018.
				</p>
				<Button
					href='/sobre-nosotros/integrantes'
					variant='textLink'
					rightArrow
					size='noPadding'
					className='self-start'>
					Ver integrantes
				</Button>
			</section>
		</div>
	);
}
