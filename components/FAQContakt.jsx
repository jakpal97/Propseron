'use client'

import { useState } from 'react'
import { Sparkles, Plus, Minus, Mail, Phone, MapPin } from 'lucide-react'

export default function FAQContact() {
	const [openFAQ, setOpenFAQ] = useState(0) // Domyślnie otwarty 4. FAQ

	// Tablica z FAQ
	const faqs = [
		{
			id: 1,
			question: 'Jak zachować spokój od pierwszej wizyty?',
			answer: 'Nasi profesjonalni sprzątacze zawsze przybywają punktualnie z kompletnym wyposażeniem. Przed rozpoczęciem usługi omówimy z Tobą wszystkie detale i preferencje, aby zapewnić najwyższą jakość obsługi dostosowaną do Twoich potrzeb.'
		},
		{
			id: 2,
			question: 'Nasze zastrzeżone metody gwarantują jakość.',
			answer: 'Używamy wyłącznie profesjonalnych, ekologicznych środków czyszczących oraz nowoczesnych technologii sprzątania. Nasz zespół przeszedł specjalistyczne szkolenia, dzięki czemu gwarantujemy najwyższy standard czystości przy pełnym bezpieczeństwie dla Twojego domu.'
		},
		{
			id: 3,
			question: 'Znajdź biuro Goclean AU w Twojej okolicy.',
			answer: 'Działamy w całym Trójmieście - Gdańsk, Gdynia, Sopot oraz okolice. Skontaktuj się z nami, aby sprawdzić dostępność w Twojej lokalizacji. Oferujemy darmową wycenę i konsultację bez zobowiązań.'
		},
		{
			id: 4,
			question: 'Odwiedź nasze biuro i zobacz nasze usługi.',
			answer: 'Tempor faucibus et pharetra ut. Nunc vestibulum egestas dignissim imperdiet nisi nunc. Cras tincidunt pellentesque dictum interdum at. Lectus congue sagittis sem cras et diam phasellus. Zapraszamy do naszego biura, gdzie pokażemy Ci pełen zakres naszych usług i odpowiemy na wszystkie pytania.'
		}
	]

	const toggleFAQ = (id) => {
		setOpenFAQ(openFAQ === id ? null : id)
	}

	return (
		<section className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
			<div className="max-w-[1400px] mx-auto px-6 lg:px-20">
				<div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
					{/* Lewa strona - FAQ */}
					<div>
						{/* Nagłówek FAQ */}
						<div className="mb-10">
							<div className="flex items-center gap-2 text-blue-500 mb-4">
								<div className="p-2 ">
									<Sparkles className="w-10 h-10" />
								</div>
								<p className="font-semibold text-sm uppercase tracking-wide">FAQ Naszej Firmy</p>
							</div>
							
							<h2 className="text-4xl lg:text-5xl font-bold text-blue-700 leading-tight">
								Często Zadawane <br />Pytania
							</h2>
						</div>

						{/* Accordion FAQ */}
						<div className="space-y-4">
							{faqs.map((faq) => (
								<div
									key={faq.id}
									className={`rounded-3xl overflow-hidden transition-all duration-300 ${
										openFAQ === faq.id
											? 'bg-blue-600 shadow-xl'
											: 'bg-gray-100 hover:bg-gray-200'
									}`}
								>
									{/* Pytanie */}
									<button
										onClick={() => toggleFAQ(faq.id)}
										className="w-full px-6 lg:px-8 py-5 lg:py-6 flex items-center justify-between text-left transition-all duration-300"
									>
										<h3
											className={`text-lg lg:text-xl font-bold pr-4 transition-colors duration-300 ${
												openFAQ === faq.id ? 'text-white' : 'text-blue-600'
											}`}
										>
											{faq.question}
										</h3>
										<div
											className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
												openFAQ === faq.id
													? 'bg-white text-blue-600 rotate-180'
													: 'bg-blue-600 text-white'
											}`}
										>
											{openFAQ === faq.id ? (
												<Minus className="w-5 h-5" />
											) : (
												<Plus className="w-5 h-5" />
											)}
										</div>
									</button>

									{/* Odpowiedź */}
									<div
										className={`transition-all duration-300 ease-in-out ${
											openFAQ === faq.id
												? 'max-h-96 opacity-100'
												: 'max-h-0 opacity-0'
										} overflow-hidden`}
									>
										<div className="px-6 lg:px-8 pb-6 lg:pb-8">
											<p className="text-white/95 leading-relaxed">
												{faq.answer}
											</p>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Prawa strona - Contact Form */}
					<div>
						{/* Nagłówek Contact */}
						<div className="mb-10">
							<div className="flex items-center gap-2 text-blue-500 mb-4">
								<div className="p-2 ">
									<Sparkles className="w-10 h-10" />
								</div>
								<p className="font-semibold text-sm uppercase tracking-wide">Skontaktuj Się</p>
							</div>
							
							<h2 className="text-4xl lg:text-5xl font-bold text-blue-700 leading-tight">
								Czuj Się Swobodnie <br />
								Skontaktować Się Z Nami.
							</h2>
						</div>

						{/* Formularz */}
						<form className="space-y-5">
							{/* Imię i Nazwisko */}
							<div className="grid sm:grid-cols-2 gap-5">
								<input
									type="text"
									placeholder="Imię*"
									className="w-full px-6 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-gray-500"
									required
								/>
								<input
									type="text"
									placeholder="Nazwisko*"
									className="w-full px-6 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-gray-500"
									required
								/>
							</div>

							{/* Email i Telefon */}
							<div className="grid sm:grid-cols-2 gap-5">
								<input
									type="email"
									placeholder="Adres Email*"
									className="w-full px-6 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-gray-500"
									required
								/>
								<input
									type="tel"
									placeholder="Numer Telefonu*"
									className="w-full px-6 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-gray-500"
									required
								/>
							</div>

							{/* Select - Wybór Usługi */}
							<select
								className="w-full px-6 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 text-gray-500 cursor-pointer"
								defaultValue=""
							>
								<option value="" disabled>Wybierz Usługę*</option>
								<option value="home">Sprzątanie Domów</option>
								<option value="office">Sprzątanie Biur</option>
								<option value="window">Mycie Okien</option>
								<option value="carpet">Pranie Dywanów</option>
								<option value="renovation">Sprzątanie Po Remoncie</option>
								<option value="commercial">Sprzątanie Komercyjne</option>
							</select>

							{/* Wiadomość */}
							<textarea
								placeholder="Wiadomość..."
								rows="5"
								className="w-full px-6 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 placeholder:text-gray-500 resize-none"
							></textarea>

							{/* Przycisk Submit */}
							<button
								type="submit"
								className="w-full bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-5 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-2 group"
							>
								<span>Wyślij Wiadomość</span>
								<svg 
									className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" 
									fill="none" 
									stroke="currentColor" 
									viewBox="0 0 24 24"
								>
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
								</svg>
							</button>
						</form>

						{/* Dodatkowe Info Kontaktowe */}
						<div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
							<div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl">
								<div className="p-2 bg-blue-600 rounded-xl">
									<Phone className="w-4 h-4 text-white" />
								</div>
								<div>
									<p className="text-xs text-gray-600">Telefon</p>
									<p className="text-sm font-bold text-gray-900">+48 123 456</p>
								</div>
							</div>
							<div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl">
								<div className="p-2 bg-blue-600 rounded-xl">
									<Mail className="w-4 h-4 text-white" />
								</div>
								<div>
									<p className="text-xs text-gray-600">Email</p>
									<p className="text-sm font-bold text-gray-900">info@prosperon.pl</p>
								</div>
							</div>
							<div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl">
								<div className="p-2 bg-blue-600 rounded-xl">
									<MapPin className="w-4 h-4 text-white" />
								</div>
								<div>
									<p className="text-xs text-gray-600">Lokalizacja</p>
									<p className="text-sm font-bold text-gray-900">Kraków</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}