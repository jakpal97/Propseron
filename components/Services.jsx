import Image from 'next/image'
import { Home, Building2, Sparkles as SparklesIcon, Wrench, Sofa, Building } from 'lucide-react'

export default function ServicesGrid() {
	// Tablica z usługami
	const services = [
		{
			id: 1,
			title: 'Sprzątanie Domów',
			description:
				'Kompleksowe sprzątanie mieszkań i domów jednorodzinnych. Zapewniamy profesjonalną obsługę i najwyższą jakość czystości w Twoim domu.',
			image: '/paniSprzat.png',
			icon: Home,
			color: 'blue',
		},
		{
			id: 2,
			title: 'Sprzątanie Biur',
			description:
				'Profesjonalne utrzymanie czystości w biurach i przestrzeniach biurowych. Dbamy o komfort Twojego zespołu i pozytywne wrażenie klientów.',
			image: '/uslugi2.jpg',
			icon: Building2,
			color: 'blue',
		},
		{
			id: 3,
			title: 'Mycie Okien',
			description:
				'Specjalistyczne mycie okien w domach i firmach. Krystalicznie czyste szyby to nasza specjalność - bez smug i zacieków.',
			image: '/uslugi3.jpg',
			icon: SparklesIcon,
			color: 'blue',
		},
		{
			id: 4,
			title: 'Sprzątanie Remontowe',
			description:
				'Usuwanie zabrudzeń po remontach i wykończeniach. Dokładne czyszczenie kurzu budowlanego, farby i innych zanieczyszczeń.',
			image: '/uslugi4.jpg',
			icon: Wrench,
			color: 'blue',
		},
		{
			id: 5,
			title: 'Pranie Dywanów',
			description:
				'Głębokie czyszczenie dywanów, wykładzin i tapicerek. Usuwamy plamy, alergeny i nieprzyjemne zapachy przywracając świeżość.',
			image: '/uslugi7.png',
			icon: Sofa,
			color: 'blue',
		},
		{
			id: 6,
			title: 'Sprzątanie Komercyjne',
			description:
				'Kompleksowe sprzątanie obiektów komercyjnych, sklepów i galerii handlowych. Dbamy o profesjonalny wizerunek Twojej firmy.',
			image: '/usluga6.png',
			icon: Building,
			color: 'blue',
		},
	]

	return (
		<section id='uslugi' className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
			<div className="max-w-[1400px] mx-auto px-6 lg:px-20">
				{/* Nagłówek */}
				<div className="text-center max-w-3xl mx-auto mb-16">
					<div className="flex items-center justify-center gap-2 text-blue-500 mb-4">
						<div className="p-2  ">
							<SparklesIcon className="w-10 h-10" />
						</div>
						<p className="font-bold text-lg uppercase tracking-wide">Funkcje Firmy</p>
					</div>

					<h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-600 mb-6 leading-tight">
						Dlaczego Warto Wybrać Nasze Usługi?
					</h2>

					<p className="text-lg text-gray-600 leading-relaxed">
						Nasza firma może być tylko tak silna jak nasi ludzie, dlatego nasz zespół zaprojektował usługi zmieniające
						zasady gry w branży sprzątania.
					</p>
				</div>

				{/* Grid z usługami */}
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
					{services.map((service, index) => {
						const IconComponent = service.icon

						return (
							<div
								key={service.id}
								className="group relative bg-white rounded-3xl overflow-hidden  transition-all duration-500 hover:-translate-y-2"
								style={{
									animationDelay: `${index * 100}ms`,
								}}>
								{/* Obrazek */}
								<div className="relative h-64 overflow-hidden ">
									<img
										src={service.image}
										alt={service.title}
										className="w-full h-full object-cover rounded-3xl group-hover:scale-110 transition-transform duration-500"
									/>

								</div>

								{/* Ikona - wystaje z obrazka */}
								<div className="absolute top-56 left-1/2 transform -translate-x-1/2 z-10">
									<div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
										<IconComponent className="w-10 h-10 text-white" strokeWidth={2.5} />
									</div>
								</div>

								{/* Zawartość */}
								<div className="pt-16 pb-8 px-6 text-center">
									<h3 className="text-2xl font-bold text-blue-700 mb-3 group-hover:text-blue-800 transition-colors">
										{service.title}
									</h3>
									<p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
								</div>

								{/* Dekoracyjny element */}
								<div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl"></div>
							</div>
						)
					})}
				</div>

				{/* Opcjonalny CTA */}
				<div className="text-center mt-12">
					<button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105">
						Skontaktuj się z nami po darmową wycenę
					</button>
				</div>
			</div>
		</section>
	)
}
