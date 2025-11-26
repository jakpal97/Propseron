'use client'

import { Sparkles, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, ArrowRight, Send } from 'lucide-react'

export default function Footer() {
	// Predefiniowane bąbelki (różne rozmiary)
	const bubbles = [
		{ id: 1, top: 10, left: 15, size: 60, delay: 0, duration: 8 },
		{ id: 2, top: 25, left: 75, size: 40, delay: 1, duration: 10 },
		{ id: 3, top: 40, left: 30, size: 80, delay: 2, duration: 12 },
		{ id: 4, top: 55, left: 85, size: 50, delay: 0.5, duration: 9 },
		{ id: 5, top: 70, left: 20, size: 70, delay: 1.5, duration: 11 },
		{ id: 6, top: 15, left: 90, size: 45, delay: 3, duration: 10 },
		{ id: 7, top: 80, left: 45, size: 55, delay: 0.8, duration: 13 },
		{ id: 8, top: 35, left: 60, size: 65, delay: 2.5, duration: 9 },
		{ id: 9, top: 90, left: 10, size: 50, delay: 1.2, duration: 11 },
		{ id: 10, top: 5, left: 50, size: 75, delay: 0.3, duration: 10 },
		{ id: 11, top: 50, left: 5, size: 40, delay: 2.8, duration: 12 },
		{ id: 12, top: 65, left: 95, size: 60, delay: 1.8, duration: 9 }
	]

	return (
		<footer className="relative bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-white overflow-hidden">
			{/* Dekoracyjne elementy w tle */}
			<div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] opacity-20"></div>
			<div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-yellow-500 rounded-full blur-[150px] opacity-10"></div>
			
			{/* Animowane bąbelki */}
			<div className="absolute inset-0 opacity-20 pointer-events-none">
				{bubbles.map((bubble) => (
					<div
						key={bubble.id}
						className="absolute rounded-full bg-gradient-to-br from-blue-400/40 to-transparent border border-blue-300/30 animate-float-bubble backdrop-blur-sm"
						style={{
							top: `${bubble.top}%`,
							left: `${bubble.left}%`,
							width: `${bubble.size}px`,
							height: `${bubble.size}px`,
							animationDelay: `${bubble.delay}s`,
							animationDuration: `${bubble.duration}s`
						}}
					>
						{/* Odbicie światła w bąbelku */}
						<div className="absolute top-2 left-2 w-3 h-3 bg-white/60 rounded-full blur-sm"></div>
					</div>
				))}
			</div>

			<div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-20">
				

				
				<div className="py-16 lg:py-20">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
				
						<div className="lg:col-span-4 space-y-6">
							<div className="flex items-center gap-3">
								<div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center">
									<Sparkles className="w-6 h-6 animate-pulse" />
								</div>
								<h3 className="text-3xl font-bold">Prosperon</h3>
							</div>
							<p className="text-gray-400 leading-relaxed text-lg">
								Tworzymy czyste przestrzenie, które inspirują. Profesjonalne sprzątanie z pasją i zaangażowaniem od 2010 roku.
							</p>
							
							
							
						</div>

					
						<div className="lg:col-span-2">
							<h4 className="text-lg font-bold mb-6 flex items-center gap-2">
								<div className="w-1 h-6 bg-blue-500 rounded-full"></div>
								Nawigacja
							</h4>
							<ul className="space-y-4">
								{['Strona główna', 'O Nas', 'Nasze Usługi', 'Projekty', 'Blog', 'Kontakt'].map((item) => (
									<li key={item}>
										<a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 group text-lg">
											<ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all duration-300" />
											{item}
										</a>
									</li>
								))}
							</ul>
						</div>

						
						<div className="lg:col-span-3">
							<h4 className="text-lg font-bold mb-6 flex items-center gap-2">
								<div className="w-1 h-6 bg-yellow-500 rounded-full"></div>
								Nasze Usługi
							</h4>
							<ul className="space-y-4">
								{[
									'Sprzątanie Mieszkań',
									'Sprzątanie Biur',
									'Mycie Okien',
									'Pranie Dywanów',
									'Sprzątanie Po Remoncie',
									'Utrzymanie Czystości'
								].map((item) => (
									<li key={item}>
										<a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 flex items-center gap-2 group text-lg">
											<div className="w-1.5 h-1.5 bg-yellow-500 rounded-full group-hover:scale-150 transition-transform"></div>
											{item}
										</a>
									</li>
								))}
							</ul>
						</div>

						
						<div className="lg:col-span-3">
							<h4 className="text-lg font-bold mb-6 flex items-center gap-2">
								<div className="w-1 h-6 bg-green-500 rounded-full"></div>
								Skontaktuj Się
							</h4>
							<ul className="space-y-6">
								<li className="group">
									<div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer">
										<div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
											<MapPin className="w-5 h-5" />
										</div>
										<div>
											<p className="font-semibold text-white mb-1">Adres</p>
											<p className="text-sm text-gray-400">ul. Przykładowa 123<br />80-001 Gdańsk</p>
										</div>
									</div>
								</li>
								<li className="group">
									<div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer">
										<div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
											<Phone className="w-5 h-5" />
										</div>
										<div>
											<p className="font-semibold text-white mb-1">Telefon</p>
											<a href="tel:+48123456789" className="text-sm text-gray-400 hover:text-green-400 transition-colors">
												+48 123 456 789
											</a>
										</div>
									</div>
								</li>
								<li className="group">
									<div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer">
										<div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
											<Mail className="w-5 h-5" />
										</div>
										<div>
											<p className="font-semibold text-white mb-1">Email</p>
											<a href="mailto:kontakt@prosperon.pl" className="text-sm text-gray-400 hover:text-purple-400 transition-colors">
												kontakt@prosperon.pl
											</a>
										</div>
									</div>
								</li>
							</ul>
						</div>
					</div>
				</div>

				
				<div className="border-t border-white/10 py-8">
					<div className="flex flex-col md:flex-row justify-between items-center gap-6">
						<p className="text-gray-400 text-center md:text-left">
							© 2024 <span className="text-blue-400 font-semibold">Prosperon</span>. Wszystkie prawa zastrzeżone. Made with ❤️ by Applike
						</p>
						<div className="flex flex-wrap justify-center gap-8 text-sm">
							<a href="#" className="text-gray-400 hover:text-blue-400 transition-colors relative group">
								Polityka Prywatności
								<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
							</a>
							<a href="#" className="text-gray-400 hover:text-blue-400 transition-colors relative group">
								Regulamin
								<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
							</a>
							
						</div>
					</div>
				</div>
			</div>

			
			<style jsx>{`
				@keyframes float-bubble {
					0%, 100% {
						transform: translateY(0) translateX(0) scale(1);
					}
					25% {
						transform: translateY(-20px) translateX(10px) scale(1.05);
					}
					50% {
						transform: translateY(-10px) translateX(-10px) scale(0.95);
					}
					75% {
						transform: translateY(-30px) translateX(5px) scale(1.02);
					}
				}
				
				.animate-float-bubble {
					animation: float-bubble ease-in-out infinite;
				}
			`}</style>
		</footer>
	)
}