'use client'
import Link from 'next/link'

import { useState } from 'react'
import {
	Sparkles,
	Check,
	Building2,
	Warehouse,
	School,
	Factory,
	Wrench,
	Calendar,
	MapPin,
	User,
	Mail,
	Phone,
	MessageSquare,
	ArrowRight,
	Shield,
	Truck,
	Clock,
    ArrowLeft,
    Home,
} from 'lucide-react'

export default function CommercialLeadForm() {
	const [step, setStep] = useState(1)
	const [formData, setFormData] = useState({
		serviceType: '',
		facilityType: '',
		facilityName: '',
		companyName: '',
		squareMeters: '',
		floors: '',
		employeeCount: '',
		needSupplies: '',
		needEquipment: '',
		frequency: '',
		preferredTime: '',
		startDate: '',
		name: '',
		position: '',
		phone: '',
		email: '',
		address: '',
		city: '',
		zip: '',
		nip: '',
		additionalInfo: '',
		budget: '',
	})

	const updateFormData = (field, value) => {
		setFormData(prev => ({ ...prev, [field]: value }))
	}

	const nextStep = () => {
		setStep(prev => Math.min(prev + 1, 4))
	}

	const prevStep = () => {
		setStep(prev => Math.max(prev - 1, 1))
	}

	const handleSubmit = e => {
		e.preventDefault()
		console.log('Form submitted:', formData)
		// Tu dodaj logikę wysyłania do API
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 lg:py-20">
			<div className="sticky top-4 z-50 max-w-7xl mx-auto px-6 lg:px-20 mb-8">
				<div className="flex justify-end">
					<Link
						href="/"
						className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-gray-50 text-gray-700 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group backdrop-blur-sm">
						<ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
						<Home className="w-5 h-5" />
						<span>Powrót</span>
					</Link>
				</div>
			</div>
			<div className="max-w-7xl mx-auto px-6 lg:px-20">
				<div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
					{/* Lewa kolumna - Sidebar */}
					<div className="lg:col-span-1">
						<div className="sticky top-8 space-y-6">
							{/* Header */}
							<div>
								<div className="flex items-center gap-2 text-blue-600 mb-4">
									<Sparkles className="w-5 h-5 animate-pulse" />
									<span className="font-semibold text-sm uppercase tracking-wide">Wycena B2B</span>
								</div>
								<h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Sprzątanie Komercyjne</h1>
								<p className="text-gray-600 text-lg">
									Kompleksowe usługi sprzątania dla obiektów przemysłowych, biurowych i użyteczności publicznej.
								</p>
							</div>

							{/* Progress Steps */}
							<div className="space-y-4">
								{[
									{ num: 1, title: 'Rodzaj obiektu', desc: 'Wybierz typ powierzchni' },
									{ num: 2, title: 'Szczegóły', desc: 'Powierzchnia i wyposażenie' },
									{ num: 3, title: 'Harmonogram', desc: 'Częstotliwość i czas' },
									{ num: 4, title: 'Dane firmy', desc: 'Kontakt i fakturowanie' },
								].map(item => (
									<div
										key={item.num}
										className={`flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 ${
											step === item.num
												? 'bg-blue-600 text-white shadow-lg scale-105'
												: step > item.num
												? 'bg-green-100 text-green-800'
												: 'bg-white text-gray-600'
										}`}>
										<div
											className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold ${
												step === item.num
													? 'bg-white text-blue-600'
													: step > item.num
													? 'bg-green-600 text-white'
													: 'bg-gray-200 text-gray-600'
											}`}>
											{step > item.num ? <Check className="w-5 h-5" /> : item.num}
										</div>
										<div>
											<p className="font-bold">{item.title}</p>
											<p className="text-sm opacity-80">{item.desc}</p>
										</div>
									</div>
								))}
							</div>

							{/* Trust Badges */}
							<div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 space-y-4">
								<h3 className="font-bold text-gray-900 flex items-center gap-2">
									<Shield className="w-5 h-5 text-blue-600" />
									Dlaczego Prosperon?
								</h3>
								<ul className="space-y-3 text-sm text-gray-700">
									{[
										'15+ lat doświadczenia',
										'Certyfikowane maszyny przemysłowe',
										'Profesjonalny sprzęt i środki',
										'Ubezpieczenie OC 5 mln PLN',
										'Elastyczne godziny pracy',
										'Stała obsługa obiektu',
									].map(item => (
										<li key={item} className="flex items-center gap-2">
											<Check className="w-4 h-4 text-green-600 flex-shrink-0" />
											{item}
										</li>
									))}
								</ul>
							</div>

							{/* Contact Info */}
							<div className="bg-white rounded-2xl p-6 space-y-4">
								<h3 className="font-bold text-gray-900">Dział Handlowy</h3>
								<div className="space-y-3">
									<a
										href="tel:+48123456789"
										className="flex items-center gap-3 text-blue-600 hover:text-blue-700 transition-colors">
										<Phone className="w-5 h-5" />
										<span className="font-semibold">+48 123 456 789</span>
									</a>
									<a
										href="mailto:biuro@prosperon.pl"
										className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors text-sm">
										<Mail className="w-4 h-4" />
										biuro@prosperon.pl
									</a>
									<div className="flex items-center gap-3 text-gray-600 text-sm">
										<Clock className="w-4 h-4" />
										Pn-Pt: 8:00 - 18:00
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Prawa kolumna - Formularz */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
							<form onSubmit={handleSubmit} className="space-y-8">
								{/* Step 1 - Rodzaj obiektu */}
								{step === 1 && (
									<div className="space-y-6 animate-fadeIn">
										<h2 className="text-2xl font-bold text-gray-900 mb-6">Jakiego typu obiekt chcesz sprzątać?</h2>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Wybierz rodzaj powierzchni*
											</label>
											<div className="grid sm:grid-cols-2 gap-4">
												{[
													{
														value: 'office',
														label: 'Biuro / Powierzchnia Biurowa',
														icon: Building2,
														desc: 'Biura, Open Space, Sale konferencyjne',
													},
													{
														value: 'warehouse',
														label: 'Magazyn / Hala Magazynowa',
														icon: Warehouse,
														desc: 'Magazyny wysokiego składowania, Centra logistyczne',
													},
													{
														value: 'production',
														label: 'Hala Produkcyjna',
														icon: Factory,
														desc: 'Zakłady produkcyjne, Fabryki',
													},
													{
														value: 'school',
														label: 'Szkoła / Placówka Edukacyjna',
														icon: School,
														desc: 'Szkoły, Przedszkola, Uczelnie',
													},
													{
														value: 'shopping',
														label: 'Galeria / Centrum Handlowe',
														icon: Building2,
														desc: 'Pasaże handlowe, Sklepy',
													},
													{
														value: 'hospital',
														label: 'Obiekt Medyczny',
														icon: Building2,
														desc: 'Przychodnie, Kliniki, Laboratoria',
													},
												].map(service => {
													const Icon = service.icon
													return (
														<button
															key={service.value}
															type="button"
															onClick={() => updateFormData('facilityType', service.value)}
															className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
																formData.facilityType === service.value
																	? 'border-blue-600 bg-blue-50 shadow-lg scale-105'
																	: 'border-gray-200 hover:border-blue-300 hover:shadow-md'
															}`}>
															<Icon
																className={`w-8 h-8 mb-3 ${
																	formData.facilityType === service.value ? 'text-blue-600' : 'text-gray-400'
																}`}
															/>
															<p className="font-semibold text-gray-900 mb-1">{service.label}</p>
															<p className="text-xs text-gray-600">{service.desc}</p>
														</button>
													)
												})}
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Jakich usług potrzebujesz?* (możesz wybrać więcej)
											</label>
											<div className="grid sm:grid-cols-2 gap-3">
												{[
													'Sprzątanie biur i pomieszczeń',
													'Maszynowe czyszczenie podłóg',
													'Czyszczenie hal magazynowych',
													'Czyszczenie hal produkcyjnych',
													'Mycie okien i przeszkleń',
													'Czyszczenie powierzchni specjalistycznych',
													'Dezynfekcja pomieszczeń',
													'Utrzymanie terenów zewnętrznych',
												].map(service => {
													const isSelected = formData.serviceType.includes(service)
													return (
														<button
															key={service}
															type="button"
															onClick={() => {
																const current = formData.serviceType.split(',').filter(Boolean)
																if (isSelected) {
																	updateFormData('serviceType', current.filter(s => s !== service).join(','))
																} else {
																	updateFormData('serviceType', [...current, service].join(','))
																}
															}}
															className={`p-4 rounded-xl border-2 transition-all duration-300 text-left text-sm ${
																isSelected ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'
															}`}>
															<div className="flex items-center gap-2">
																<div
																	className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
																		isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
																	}`}>
																	{isSelected && <Check className="w-3 h-3 text-white" />}
																</div>
																<span className="font-medium text-gray-900">{service}</span>
															</div>
														</button>
													)
												})}
											</div>
										</div>

										<div className="grid sm:grid-cols-2 gap-4">
											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">Nazwa obiektu*</label>
												<input
													type="text"
													value={formData.facilityName}
													onChange={e => updateFormData('facilityName', e.target.value)}
													placeholder="np. Magazyn Centralny"
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
												/>
											</div>

											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">Nazwa firmy*</label>
												<input
													type="text"
													value={formData.companyName}
													onChange={e => updateFormData('companyName', e.target.value)}
													placeholder="np. ABC Sp. z o.o."
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
												/>
											</div>
										</div>
									</div>
								)}

								{/* Step 2 - Szczegóły obiektu */}
								{step === 2 && (
									<div className="space-y-6 animate-fadeIn">
										<h2 className="text-2xl font-bold text-gray-900 mb-6">Szczegóły obiektu</h2>

										<div className="grid sm:grid-cols-2 gap-4">
											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">
													Powierzchnia do sprzątania (m²)*
												</label>
												<input
													type="number"
													value={formData.squareMeters}
													onChange={e => updateFormData('squareMeters', e.target.value)}
													placeholder="np. 2500"
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
												/>
											</div>

											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">Liczba kondygnacji</label>
												<select
													value={formData.floors}
													onChange={e => updateFormData('floors', e.target.value)}
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900">
													<option value="">Wybierz</option>
													<option value="1">1 kondygnacja</option>
													<option value="2">2 kondygnacje</option>
													<option value="3-5">3-5 kondygnacji</option>
													<option value="5+">Powyżej 5</option>
												</select>
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Liczba pracowników w obiekcie
											</label>
											<select
												value={formData.employeeCount}
												onChange={e => updateFormData('employeeCount', e.target.value)}
												className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900">
												<option value="">Wybierz</option>
												<option value="1-10">1-10 osób</option>
												<option value="11-50">11-50 osób</option>
												<option value="51-100">51-100 osób</option>
												<option value="101-200">101-200 osób</option>
												<option value="200+">Powyżej 200</option>
											</select>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Czy posiadacie własny sprzęt i środki czystości?*
											</label>
											<div className="grid sm:grid-cols-3 gap-4">
												{[
													{ value: 'no', label: 'Nie - Prosperon dostarcza wszystko', badge: 'Polecane' },
													{ value: 'partial', label: 'Częściowo - mamy podstawowy sprzęt' },
													{ value: 'yes', label: 'Tak - mamy pełne wyposażenie' },
												].map(option => (
													<button
														key={option.value}
														type="button"
														onClick={() => updateFormData('needEquipment', option.value)}
														className={`relative p-5 rounded-xl border-2 transition-all duration-300 text-left ${
															formData.needEquipment === option.value
																? 'border-blue-600 bg-blue-50'
																: 'border-gray-200 hover:border-blue-300'
														}`}>
														{option.badge && (
															<span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
																{option.badge}
															</span>
														)}
														<p className="font-semibold text-gray-900 text-sm">{option.label}</p>
													</button>
												))}
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Potrzebujecie sprzętu maszynowego?*
											</label>
											<p className="text-sm text-gray-600 mb-3">
												np. maszyny do czyszczenia podłóg, odkurzacze przemysłowe, automaty
											</p>
											<div className="grid sm:grid-cols-2 gap-4">
												{[
													{ value: 'yes', label: 'Tak - potrzebujemy maszyn', icon: Truck },
													{ value: 'no', label: 'Nie - tylko ręczne sprzątanie' },
												].map(option => {
													const Icon = option.icon
													return (
														<button
															key={option.value}
															type="button"
															onClick={() => updateFormData('needSupplies', option.value)}
															className={`p-5 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 ${
																formData.needSupplies === option.value
																	? 'border-blue-600 bg-blue-50'
																	: 'border-gray-200 hover:border-blue-300'
															}`}>
															{Icon && <Icon className="w-6 h-6 text-gray-600" />}
															<p className="font-semibold text-gray-900">{option.label}</p>
														</button>
													)
												})}
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Szacowany budżet miesięczny (opcjonalnie)
											</label>
											<select
												value={formData.budget}
												onChange={e => updateFormData('budget', e.target.value)}
												className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900">
												<option value="">Wybierz przedział</option>
												<option value="1000-3000">1 000 - 3 000 PLN</option>
												<option value="3000-5000">3 000 - 5 000 PLN</option>
												<option value="5000-10000">5 000 - 10 000 PLN</option>
												<option value="10000-20000">10 000 - 20 000 PLN</option>
												<option value="20000+">Powyżej 20 000 PLN</option>
											</select>
										</div>
									</div>
								)}

								{/* Step 3 - Harmonogram */}
								{step === 3 && (
									<div className="space-y-6 animate-fadeIn">
										<h2 className="text-2xl font-bold text-gray-900 mb-6">Harmonogram sprzątania</h2>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Częstotliwość sprzątania*
											</label>
											<div className="grid sm:grid-cols-2 gap-4">
												{[
													{
														value: 'daily',
														label: 'Codziennie',
														badge: 'Najczęściej wybierane',
														desc: '5x w tygodniu',
													},
													{ value: 'weekly', label: 'Co tydzień', desc: '1x w tygodniu' },
													{ value: 'biweekly', label: 'Co 2 tygodnie', desc: '2x w miesiącu' },
													{ value: 'monthly', label: 'Co miesiąc', desc: '1x w miesiącu' },
													{ value: 'one-time', label: 'Jednorazowo', desc: 'Sprzątanie po remoncie, generalne' },
													{ value: 'custom', label: 'Indywidualny harmonogram', desc: 'Ustalmy razem' },
												].map(freq => (
													<button
														key={freq.value}
														type="button"
														onClick={() => updateFormData('frequency', freq.value)}
														className={`relative p-5 rounded-xl border-2 transition-all duration-300 text-left ${
															formData.frequency === freq.value
																? 'border-blue-600 bg-blue-50 shadow-lg'
																: 'border-gray-200 hover:border-blue-300'
														}`}>
														{freq.badge && (
															<span className="absolute top-2 right-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
																Popularne
															</span>
														)}
														<p className="font-semibold text-gray-900 mb-1">{freq.label}</p>
														<p className="text-xs text-gray-600">{freq.desc}</p>
													</button>
												))}
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Preferowane godziny sprzątania*
											</label>
											<div className="grid sm:grid-cols-2 gap-4">
												{[
													{ value: 'morning', label: 'Rano (6:00 - 10:00)', desc: 'Przed rozpoczęciem pracy' },
													{ value: 'day', label: 'W ciągu dnia (10:00 - 18:00)', desc: 'Podczas pracy firmy' },
													{ value: 'evening', label: 'Wieczorem (18:00 - 22:00)', desc: 'Po zakończeniu pracy' },
													{ value: 'night', label: 'Nocą (22:00 - 6:00)', desc: 'Całonocne sprzątanie' },
												].map(time => (
													<button
														key={time.value}
														type="button"
														onClick={() => updateFormData('preferredTime', time.value)}
														className={`p-5 rounded-xl border-2 transition-all duration-300 text-left ${
															formData.preferredTime === time.value
																? 'border-blue-600 bg-blue-50'
																: 'border-gray-200 hover:border-blue-300'
														}`}>
														<p className="font-semibold text-gray-900 mb-1">{time.label}</p>
														<p className="text-xs text-gray-600">{time.desc}</p>
													</button>
												))}
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Preferowana data rozpoczęcia współpracy*
											</label>
											<div className="relative">
												<Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
												<input
													type="date"
													value={formData.startDate}
													onChange={e => updateFormData('startDate', e.target.value)}
													className="w-full pl-14 pr-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900"
												/>
											</div>
										</div>
									</div>
								)}

								{/* Step 4 - Dane firmy */}
								{step === 4 && (
									<div className="space-y-6 animate-fadeIn">
										<h2 className="text-2xl font-bold text-gray-900 mb-6">Dane kontaktowe i fakturowe</h2>

										<div className="grid sm:grid-cols-2 gap-4">
											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">
													Imię i nazwisko osoby kontaktowej*
												</label>
												<div className="relative">
													<User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
													<input
														type="text"
														value={formData.name}
														onChange={e => updateFormData('name', e.target.value)}
														placeholder="Jan Kowalski"
														className="w-full pl-14 pr-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
														required
													/>
												</div>
											</div>

											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">Stanowisko</label>
												<input
													type="text"
													value={formData.position}
													onChange={e => updateFormData('position', e.target.value)}
													placeholder="np. Kierownik ds. Administracji"
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
												/>
											</div>
										</div>

										<div className="grid sm:grid-cols-2 gap-4">
											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">Telefon*</label>
												<div className="relative">
													<Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
													<input
														type="tel"
														value={formData.phone}
														onChange={e => updateFormData('phone', e.target.value)}
														placeholder="+48 123 456 789"
														className="w-full pl-14 pr-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
														required
													/>
												</div>
											</div>

											<div>
												<label className="block text-sm font-semibold text-gray-700 mb-3">Email firmowy*</label>
												<div className="relative">
													<Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
													<input
														type="email"
														value={formData.email}
														onChange={e => updateFormData('email', e.target.value)}
														placeholder="jan.kowalski@firma.pl"
														className="w-full pl-14 pr-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
														required
													/>
												</div>
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">
												Adres obiektu do sprzątania*
											</label>
											<div className="relative mb-4">
												<MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
												<input
													type="text"
													value={formData.address}
													onChange={e => updateFormData('address', e.target.value)}
													placeholder="ul. Przemysłowa 123"
													className="w-full pl-14 pr-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
													required
												/>
											</div>

											<div className="grid sm:grid-cols-3 gap-4">
												<input
													type="text"
													value={formData.city}
													onChange={e => updateFormData('city', e.target.value)}
													placeholder="Miasto"
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
													required
												/>
												<input
													type="text"
													value={formData.zip}
													onChange={e => updateFormData('zip', e.target.value)}
													placeholder="Kod pocztowy"
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
												/>
												<input
													type="text"
													value={formData.nip}
													onChange={e => updateFormData('nip', e.target.value)}
													placeholder="NIP (opcjonalnie)"
													className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-500"
												/>
											</div>
										</div>

										<div>
											<label className="block text-sm font-semibold text-gray-700 mb-3">Dodatkowe informacje</label>
											<div className="relative">
												<MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
												<textarea
													value={formData.additionalInfo}
													onChange={e => updateFormData('additionalInfo', e.target.value)}
													placeholder="Specjalne wymagania, dostęp do obiektu, uwagi techniczne..."
													rows="5"
													className="w-full pl-14 pr-6 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 outline-none transition-all resize-none text-gray-900 placeholder:text-gray-500"
												/>
											</div>
										</div>

										<div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
											<div className="flex items-start gap-3">
												<input type="checkbox" id="consent" required className="mt-1 w-5 h-5 rounded border-gray-300" />
												<label htmlFor="consent" className="text-sm text-gray-700">
													Wyrażam zgodę na przetwarzanie moich danych osobowych w celu przesłania oferty handlowej.
													Administratorem danych jest Prosperon Sp. z o.o. Szczegóły w{' '}
													<a href="/polityka-prywatnosci" className="text-blue-600 underline">
														Polityce Prywatności
													</a>
													.
												</label>
											</div>
										</div>
									</div>
								)}

								{/* Navigation Buttons */}
								<div className="flex justify-between items-center pt-6 border-t border-gray-200">
									{step > 1 && (
										<button
											type="button"
											onClick={prevStep}
											className="px-8 py-4 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-all duration-300">
											← Wstecz
										</button>
									)}

									{step < 4 ? (
										<button
											type="button"
											onClick={nextStep}
											className="ml-auto px-8 py-4 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 group">
											<span>Dalej</span>
											<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
										</button>
									) : (
										<button
											type="submit"
											className="ml-auto px-10 py-5 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-white font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center gap-3">
											<Check className="w-6 h-6" />
											<span>Wyślij zapytanie ofertowe</span>
										</button>
									)}
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>

			<style jsx>{`
				@keyframes fadeIn {
					from {
						opacity: 0;
						transform: translateY(20px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}

				.animate-fadeIn {
					animation: fadeIn 0.5s ease-out;
				}
			`}</style>
		</div>
	)
}
