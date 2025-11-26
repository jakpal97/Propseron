'use client'

import { Sparkles, ArrowLeft, ArrowRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { useRef } from 'react'


import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function LatestProjects() {
	const swiperRef = useRef(null)

	// Tablica z projektami
	const projects = [
		{
			id: 1,
			title: 'Pranie Dywanów',
			category: 'Residential',
			image: '/usluga6.png',
			description: 'Profesjonalne pranie dywanów w domu klienta'
		},
		{
			id: 2,
			title: 'Mycie Okien',
			category: 'Commercial',
			image: '/uslugi2.jpg',
			description: 'Kompleksowe mycie okien w biurowcu'
		},
		{
			id: 3,
			title: 'Sprzątanie Biura',
			category: 'Office',
			image: '/uslugi3.jpg',
			description: 'Utrzymanie czystości przestrzeni biurowej'
		},
		{
			id: 4,
			title: 'Sprzątanie Domu',
			category: 'Residential',
			image: '/uslugi4.jpg',
			description: 'Kompleksowe sprzątanie domu jednorodzinnego'
		},
		{
			id: 5,
			title: 'Czyszczenie Po Remoncie',
			category: 'Renovation',
			image: '/uslugi5.jpg',
			description: 'Usuwanie zabrudzeń po remoncie'
		}
	]

	return (
		<section id='portfolio' className="py-16 lg:py-24 bg-white relative overflow-hidden">
			<div className="max-w-[1600px] mx-auto px-6 lg:px-20">
				{/* Nagłówek */}
				<div className="grid lg:grid-cols-2 gap-8 mb-12 lg:mb-16">
					{/* Lewa strona */}
					<div>
						<div className="flex items-center gap-2 text-blue-600 mb-4">
							<div className="p-2  animate-pulse">
								<Sparkles className="w-10 h-10 animate-sparkle" />
							</div>
							<p className="font-semibold text-sm uppercase tracking-wide">Nasza praca</p>
						</div>
						
						<h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-700 leading-tight">
							Nasze ostatnie projekty
						</h2>
					</div>

					{/* Prawa strona */}
					<div className="flex flex-col justify-end">
						<p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-6">
							Enim egestas tempor laoreet magna at ac penatibus. Et ipsum goat amet vitae ultrices lobortis vel turpis. Vivamus est scelerisque maecenas aliquam lacus praesent commodo. Lorem bibendum ultricies dolor.
						</p>

						{/* Custom Navigation Buttons */}
						<div className="flex gap-3">
							<button
								onClick={() => swiperRef.current?.slidePrev()}
								className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-blue-600 text-gray-700 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-xl"
							>
								<ArrowLeft className="w-5 h-5" />
							</button>
							<button
								onClick={() => swiperRef.current?.slideNext()}
								className="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-xl"
							>
								<ArrowRight className="w-5 h-5" />
							</button>
						</div>
					</div>
				</div>

				{/* Karuzela */}
				<div className="relative">
					<Swiper
						modules={[Navigation, Pagination, Autoplay]}
						spaceBetween={30}
						slidesPerView={1}
						speed={800}
						loop={true}
						autoplay={{
							delay: 4000,
							disableOnInteraction: false,
						}}
						onSwiper={(swiper) => {
							swiperRef.current = swiper
						}}
						breakpoints={{
							640: {
								slidesPerView: 2,
								spaceBetween: 20,
							},
							1024: {
								slidesPerView: 3,
								spaceBetween: 30,
							},
							1280: {
								slidesPerView: 4,
								spaceBetween: 30,
							},
						}}
						className="!pb-12"
					>
						{projects.map((project, index) => (
							<SwiperSlide key={project.id}>
								<div 
									className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
									style={{
										animationDelay: `${index * 100}ms`
									}}
								>
									{/* Obrazek */}
									<div className="relative h-80 overflow-hidden bg-gray-200">
										<img
											src={project.image}
											alt={project.title}
											className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
										/>
										
										{/* Overlay */}
										<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
											<div className="absolute bottom-6 left-6 right-6">
												<span className="inline-block px-4 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-full mb-3">
													{project.category}
												</span>
												<h3 className="text-white text-2xl font-bold mb-2">
													{project.title}
												</h3>
												<p className="text-white/90 text-sm">
													{project.description}
												</p>
											</div>
										</div>

										{/* Ikona View */}
										<div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300 shadow-lg">
											<svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
											</svg>
										</div>
									</div>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>

				{/* Przycisk View All */}
				<div className="text-center mt-12">
					<button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105">
						Zobacz wszystkie
					</button>
				</div>
			</div>

			{/* Animacje */}
			<style jsx>{`
				@keyframes sparkle {
					0%, 100% {
						opacity: 1;
						transform: scale(1);
					}
					50% {
						opacity: 0.5;
						transform: scale(1.2);
					}
				}
				
				.animate-sparkle {
					animation: sparkle 2s ease-in-out infinite;
				}
			`}</style>
		</section>
	)
}