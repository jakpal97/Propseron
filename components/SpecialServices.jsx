'use client'
import { Sparkles } from 'lucide-react'

export default function SpecialServices() {
	return (
		<section id="dlaczegoMy" className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
			<div className="max-w-[1400px] mx-auto px-6 lg:px-20">
				{/* Górna sekcja - Nagłówek */}
				<div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
					<div className="space-y-6">
						<div className="flex items-center gap-2 text-blue-700">
							<div className="p-2  rounded-lg animate-pulse">
								<Sparkles className="w-10 h-10 animate-sparkle" />
							</div>
							<p className="text-lg font-bold uppercase tracking-wide">Prosperon</p>
						</div>
						<h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-600 leading-tight font-poppins">
							Czego możesz się<br /> spodziewać po Nas?
						</h2>
					</div>
					
					<div className="flex flex-col gap-5 text-gray-700">
						<p className="text-base lg:text-lg leading-relaxed">
							Poświęcimy czas na omówienie Twoich preferencji i priorytetów przed pierwszą usługą sprzątania domu, a
							nasi domowi sprzątacze zawsze przybędą z Twoim spersonalizowanym planem sprzątania, aby upewnić się, że
							wszystkie Twoje potrzeby zostaną uwzględnione.
						</p>
						<p className="text-base lg:text-lg leading-relaxed">
							Nasi eksperci od sprzątania dostarczają najwyższą jakość czystości, na którą zawsze możesz liczyć. Pozwól
							nam pomóc Ci we wszystkich Twoich obowiązkach związanych ze sprzątaniem i dezynfekcją.
						</p>
					</div>
				</div>

				{/* Dolna sekcja - Karty usług */}
				<div className="grid md:grid-cols-2 gap-6 lg:gap-8">
					{/* Karta 1 */}
					<div className="group relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
						<div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
						
						<div className='flex gap-5 items-start mb-6 relative z-10'>
							<div className="flex-shrink-0 w-20 h-20 bg-white rounded-2xl p-3 border-4 border-blue-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
								<img className="w-full h-full object-contain" src="/hands.png" alt="myjące ręce" />
							</div>
							<h3 className='text-2xl lg:text-3xl font-bold text-gray-900 pt-2'>
								Profesjonalna <br/>dezynfekcja
							</h3>
						</div>

						<p className="text-base text-gray-700 leading-relaxed relative z-10">
							Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repudiandae sapiente a ducimus assumenda tempore
							amet molestias ea fuga. Similique, consequatur!
						</p>
					</div>

					{/* Karta 2 */}
					<div className="group relative bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
						<div className="absolute top-0 right-0 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
						
						<div className='flex gap-5 items-start mb-6 relative z-10'>
							<div className="flex-shrink-0 w-20 h-20 bg-white rounded-2xl p-3 border-4 border-yellow-400 shadow-lg group-hover:scale-110 transition-transform duration-300">
								<img className="w-full h-full object-contain" src="/sprzataczka.png" alt="Personel sprzątający" />
							</div>
							<h3 className='text-2xl lg:text-3xl font-bold pt-2'>
								Profesjonalny <br/>personel
							</h3>
						</div>

						<p className="text-base text-blue-50 leading-relaxed relative z-10">
							Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repudiandae sapiente a ducimus assumenda tempore
							amet molestias ea fuga. Similique, consequatur!
						</p>
					</div>

					{/* Karta 3 */}
					<div className="group relative bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
						<div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
						
						<div className='flex gap-5 items-start mb-6 relative z-10'>
							<div className="flex-shrink-0 w-20 h-20 bg-white rounded-2xl p-3 border-4 border-yellow-400 shadow-lg group-hover:scale-110 transition-transform duration-300">
								<img className="w-full h-full object-contain" src="/sprzet.png" alt="sprzęt do mycia" />
							</div>
							<h3 className='text-2xl lg:text-3xl font-bold pt-2'>
								Profesjonalny <br/>sprzęt
							</h3>
						</div>

						<p className="text-base text-blue-50 leading-relaxed relative z-10">
							Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repudiandae sapiente a ducimus assumenda tempore
							amet molestias ea fuga. Similique, consequatur!
						</p>
					</div>

					{/* Karta 4 - Wyróżniona */}
					<div className="group relative bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
						<div className="absolute top-0 right-0 w-32 h-32 bg-yellow-300 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
						
						<div className='flex gap-5 items-start mb-6 relative z-10'>
							<div className="flex-shrink-0 w-20 h-20 bg-white rounded-2xl p-3 border-4 border-blue-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
								<img className="w-full h-full object-contain" src="/kciuk.png" alt="gwarancja" />
							</div>
							<h3 className='text-2xl lg:text-3xl font-bold text-gray-900 pt-2'>
								100% Gwarancja <br/>zadowolenia
							</h3>
						</div>

						<p className="text-base text-gray-800 leading-relaxed relative z-10">
							Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repudiandae sapiente a ducimus assumenda tempore
							amet molestias ea fuga. Similique, consequatur!
						</p>
					</div>
				</div>
			</div>

			<style jsx>{`
				@keyframes sparkle {
					0%, 100% {
						opacity: 1;
						transform: scale(1) rotate(0deg);
					}
					50% {
						opacity: 0.5;
						transform: scale(1.2) rotate(180deg);
					}
				}
				
				.animate-sparkle {
					animation: sparkle 2s ease-in-out infinite;
				}
			`}</style>
		</section>
	)
}