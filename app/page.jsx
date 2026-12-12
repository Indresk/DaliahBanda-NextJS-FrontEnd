import Button from '@/frontend/components/buttons/GeneralButton';
import Integrantes from './_components/index/Integrantes';
import RecommendedSong from './_components/index/RecommendedSong';
import FlyersCarousel from './_components/index/FlyersCarousel';
import Hero from '@/frontend/components/sections/Hero';
import FeatureCard from '@/frontend/components/sections/FeatureCard';
import DiagonalBand from '@/frontend/components/sections/DiagonalBand';
import Heading, { Highlight } from '@/frontend/components/ui/Heading';
import Image from '@/frontend/components/ui/FadeImage';
import DaliahLogo from '@/frontend/assets/svg/DaliahLogo';
import JsonLd from '@/frontend/seo/JsonLd';
import { buildMetadata } from '@/frontend/seo/buildMetadata';
import { homeMeta } from '@/frontend/seo/pages/home.meta';
import { buildMusicGroupSchema } from '@/frontend/seo/schema/musicGroup';
import { getActiveFlyers } from '@/back/services/flyers.cache';
import { getActiveMembers } from '@/back/services/members.cache';
import {
	getAlbums,
	getFeaturedSong,
	getRelatedWorks,
	getSongs,
} from '@/back/services/music.cache';

export const metadata = buildMetadata(homeMeta);

export default async function Home() {
	const [members, flyers, featuredSong, albums, songs] = await Promise.all([
		getActiveMembers(),
		getActiveFlyers(),
		getFeaturedSong(),
		getAlbums(),
		getSongs(),
	]);
	const related = featuredSong
		? await getRelatedWorks(featuredSong.album.id, featuredSong.id)
		: null;

	return (
		<>
			<JsonLd data={buildMusicGroupSchema({ members, albums, songs })} />
			<Hero
				image={{
					src: 'https://assets.daliahbanda.com/images/hero/hero-home-lg-2700-1080-v1.webp',
					width: 2700,
					height: 1080,
				}}
				mobileImage={{
					src: 'https://assets.daliahbanda.com/images/hero/hero-home-sm-1280-960-v2.webp',
					width: 1280,
					height: 960,
				}}
				alt='Daliah Banda tocando en vivo en escenario de rock alternativo en Bogotá'
				title='Daliah Banda - Metalcore y Pop Emo Punk desde Bogotá'
			/>
			<div className='flex flex-row'>
				<div className='flex items-end basis-[20%] pl-8 pt-14 md:pl-14 shrink-0'>
					<Image
						width={576}
						height={1280}
						sizes='20vw'
						className='block h-full w-auto max-w-full object-contain'
						src='https://assets.daliahbanda.com/images/promo/promo-setlist-2025-v1.jpeg'
						alt='Set list de Daliah Banda tocando en vivo en escenario de rock alternativo en Bogotá'
					/>
				</div>
				<section className='p-8 pt-14 pb-0 md:p-14 md:pb-0 flex-1 flex flex-col gap-6 justify-center '>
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
				</section>

				<LiveFeatureCard className='hidden md:flex md:basis-[45%]' />
			</div>

			<div className='relative'>
				<section className='flex justify-end pt-15 md:pt-20 lg:pt-30 xl:pt-50 pb-14 px-8 md:pr-34'>
					<div className='md:basis-[50%] flex flex-col gap-4'>
						<Heading className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl'>
							¿Quieres vernos en el escenario?
						</Heading>
						<Button
							href='/galeria'
							variant='textLink'
							size='noPadding'
							rightArrow
							className='self-start'>
							Visita nuestra galeria de fotos
						</Button>
					</div>
				</section>
				<div className='w-full absolute bottom-0 left-0 z-[-2] aspect-4/3 md:aspect-5/2 mask-[linear-gradient(to_top,black,transparent)]'>
					<Image
						fill
						sizes='100vw'
						className='object-cover'
						src='https://assets.daliahbanda.com/images/live/unal/show-randb2/unal-show2-34-v1.jpg'
						alt='Guitarrista ritmico tocando en vivo su guitarra estilo stratocaster roja.'
					/>
				</div>
			</div>
			{/* Tarjeta de live - se movio completamente de lugar solo para mobile */}
			<LiveFeatureCard className='md:hidden' aria-hidden='true' />

			<div className=''>
				<section className='flex flex-col md:flex-row px-8 py-14 gap-8 md:p-14 md:gap-14'>
					<div className='flex flex-col gap-4 md:gap-14 text-base md:text-lg basis-[50%] self-center'>
						<Heading
							className='text-5xl md:text-5xl'
							subtitle='Metalcore, Pop Emo Punk y Rock Alternativo'>
							Estilo musical e <Highlight>influencias</Highlight>
						</Heading>
						<p>
							Nuestro sonido como Daliah se mueve entre el metalcore moderno, el
							<strong> pop emo punk</strong> y el rock alternativo, con
							influencias del punk rock de los 90 y 2000 y el metal progresivo
							de décadas posteriores.
						</p>
						<p>
							De ahí que nuestras canciones sean tan melódicas, intensas y
							<strong> cargadas de energía</strong>, con estructuras dinámicas y
							una fuerte identidad <strong>emocional</strong>.
						</p>
					</div>
					<div className='grid basis-[50%] grid-cols-[1fr_1fr] grid-rows-6 gap-x-8 md:gap-x-14 lg:gap-x-20 gap-y-6 lg:px-14'>
						<Image
							width={1366}
							height={615}
							sizes='(min-width: 1024px) calc(25vw - 138px), (min-width: 768px) calc(25vw - 70px), calc(50vw - 48px)'
							className='col-start-1 row-start-2 row-span-2 h-full w-full object-cover aspect-square'
							src='https://assets.daliahbanda.com/images/backstage/backstage-usb2-v1.jpg'
							alt='Daliah Banda posando en los camerinos de la Universidad San Buenaventura en Bogotá.'
						/>
						<Image
							width={1080}
							height={1350}
							sizes='(min-width: 1024px) calc(25vw - 138px), (min-width: 768px) calc(25vw - 70px), calc(50vw - 48px)'
							className='col-start-1 row-start-5 row-span-2 h-full w-full object-cover aspect-square'
							src='https://assets.daliahbanda.com/images/backstage/recording-silvia-1-v1.webp'
							alt='Silvia, cantante de Daliah Banda durante la sesión de grabación de voces.'
						/>
						<Image
							width={829}
							height={545}
							sizes='(min-width: 1024px) calc(25vw - 138px), (min-width: 768px) calc(25vw - 70px), calc(50vw - 48px)'
							className='col-start-2 row-start-1 row-span-2 h-full w-full object-cover aspect-square'
							src='https://assets.daliahbanda.com/images/live/cambridge/cambridge-p2p-v1.jpg'
							alt='Silvia y Mike de Daliah Banda durante presentación en vivo en el colegio Cambridge en bogotá.'
						/>
						<Image
							width={901}
							height={1600}
							sizes='(min-width: 1024px) calc(25vw - 138px), (min-width: 768px) calc(25vw - 70px), calc(50vw - 48px)'
							className='col-start-2 row-start-4 row-span-2 h-full w-full object-cover aspect-square'
							src='https://assets.daliahbanda.com/images/live/kaiju/kaiju-show-v1.jpeg'
							alt='Daliah Banda durante presentación en vivo en el bar Kaiju en Bogotá.'
						/>
					</div>
				</section>

				<DiagonalBand
					title={
						<>
							<Highlight onLight>Integrantes</Highlight> de la banda
						</>
					}
					subtitle='Formación actual'
					aside={<DaliahLogo invert={false} />}>
					<Integrantes members={members} />
				</DiagonalBand>
			</div>
			{featuredSong && (
				<div className='px-8 pb-14 md:px-14'>
					<RecommendedSong song={featuredSong} related={related} />
				</div>
			)}

			{flyers.length > 0 && <FlyersCarousel flyers={flyers} />}
		</>
	);
}

// Tarjeta del streaming en vivo: en escritorio va junto a "¿Quiénes somos?" y en móvil más abajo
function LiveFeatureCard(props) {
	return (
		<FeatureCard
			image={{
				src: 'https://assets.daliahbanda.com/images/live/unal/show-randb3/unal-portada2-v1.jpg',
				width: 1440,
				height: 1440,
				alt: 'Daliah Banda transmitiendo ensayo en vivo de metalcore desde Bogotá',
			}}
			title='Daliah Banda: En vivo'
			action={{ label: 'Ver ensayo en vivo', href: '/en-vivo', title: 'Ver a Daliah Banda en vivo' }}
			{...props}>
			{'Accede a nuestro streaming oficial vía '}
			<a
				className='underline'
				href='https://kick.com/daliahbanda'
				target='_blank'
				rel='noopener noreferrer'>
				Kick
			</a>
			{
				' y conoce nuestro proceso creativo, los arreglos en tiempo real y la energía de la banda durante nuestras sesiones de ensayo.'
			}
		</FeatureCard>
	);
}
