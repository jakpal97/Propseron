import { Sparkles } from 'lucide-react'
import { CheckCircle2 } from 'lucide-react'

export default function About() {
	return (
		<div id='oNas' className="bg-white max-h-screen pt-20">
			<div className="flex items-center justify-content gap-10 bg-gradient-to-t from-gray-200 from-70% to-transparent md:from-80% lg:from-80%">
				<img src="/aboutpic.png" alt="Pani sprzątaczka z wiadrem"  className=" max-w-[900px]  object vcover rounded-r-2xl "/>
				<div >
					<div className="flex items-center gap-2 text-blue-700">
						<div className="p-2  rounded-lg animate-pulse">
							<Sparkles className="w-10 h-10 animate-sparkle" />
						</div>
						<p className="text-lg font-bold uppercase tracking-wide">O Nas Prosperon</p>
					</div>
					<h2 className="text-4xl font-bold text-blue-700 pt-5 pb-5">
						Dlaczego Warto Wybrać
						<br />
						Nasze Usługi?{' '}
					</h2>
					<p className="text-gray-700 text-lg leading-relaxed ">
						Skuteczne, Przyjazne, Profesjonalne Sprzątanie Mieszkań i Biur w Trójmieście - Twoja Satysfakcja
						Gwarantowana!
					</p>
					<p className="text-gray-700 text-lg leading-relaxed ">
						Jako eksperci w branży sprzątania, pomagamy zarówno domom, jak i firmom osiągnąć najwyższy poziom czystości.
						Dzięki profesjonalnemu podejściu, ekologicznym środkom i doświadczonemu zespołowi, zapewniamy usługi na
						najwyższym poziomie.
					</p>
					<div className="space-y-4 pt-10 pb-10">
						<div className="flex items-center gap-3">
							<CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
							<p className="text-gray-700 text-lg">Sprzątanie Mieszkań i Domów w Trójmieście</p>
						</div>
						<div className="flex items-center gap-3">
							<CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
							<p className="text-gray-700 text-lg">Kompleksowe Sprzątanie Biur i Powierzchni Komercyjnych</p>
						</div>
						<div className="flex items-center gap-3">
							<CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
							<p className="text-gray-700 text-lg">Profesjonalne Czyszczenie Podłóg i Dywanów</p>
						</div>
					</div>
                    <div className="text-center mt-12 mb-10">
					<button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105">
						Skontaktuj się z nami po darmową wycenę
					</button>
				</div>
				</div>
			</div>
		</div>
	)
}
