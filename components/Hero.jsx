
import { Sparkles, Play } from 'lucide-react'

export default function Hero() {
	return (
		<div className="relative  bg-gradient-to-br from-gray-50 pt-15 via-gray-100 to-gray-200 overflow-hidden">
			{/* Dekoracyjne elementy w tle */}
			<div className="absolute top-20 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
			<div className="absolute bottom-20 left-0 w-80 h-80 bg-yellow-200 rounded-full blur-3xl opacity-20"></div>
			
			<div className="container mx-auto px-6 lg:px-12 py-12 lg:py-5 relative z-10">
				<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-[1400px] mx-auto">
					{/* Lewa strona - Treść */}
					<div className="space-y-6 lg:space-y-8 lg:pr-8">
						{/* Badge */}
						<div className="inline-flex items-center gap-2  text-blue-700 px-4 py-2 rounded-full">
							<Sparkles className="w-10 h-10 animate-pulse" />
							<span className="font-semibold text-sm">Witamy w Prosperon!</span>
						</div>

						{/* Nagłówek */}
						<div className="space-y-4">
							<h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
								Jesteśmy wiodącą firmą<br />
								<span className="text-blue-700">sprzątającą dla firm i biur</span>
							</h1>
							<p className="text-gray-600 text-base lg:text-lg max-w-xl leading-relaxed">
								Profesjonalne sprzątanie dostosowane do Twoich potrzeb. Nasz doświadczony zespół 
								zapewnia najwyższą jakość usług z wykorzystaniem ekologicznych środków czyszczących.
							</p>
						</div>

						{/* Przyciski */}
						<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
							<button className="group bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 flex items-center gap-2">
								<span>Nasze Usługi</span>
								<svg 
									className="w-5 h-5 group-hover:translate-x-1 transition-transform" 
									fill="none" 
									stroke="currentColor" 
									viewBox="0 0 24 24"
								>
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
								</svg>
							</button>
							
							
						</div>
					</div>

					{/* Prawa strona - Obrazek z okrągłym tłem (NIE ZMIENIONE) */}
					<div className="flex justify-center lg:justify-start items-start h-full bg-blue-800 rounded-full">
						<img src="/girl.png" alt="sprzątajaca Pani" />
					</div>
				</div>
			</div>
		</div>
	)
}