'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function NavBar() {
	const pathname = usePathname()
	const [isScrolled, setIsScrolled] = useState(false)
	const [showNavbar, setShowNavbar] = useState(true)
	const [lastScrollY, setLastScrollY] = useState(0)

	// Śledź scroll - pokazuj/ukrywaj navbar
	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY

			setIsScrolled(currentScrollY > 50)

			if (currentScrollY > lastScrollY && currentScrollY > 100) {
				setShowNavbar(false)
			} else {
				setShowNavbar(true)
			}

			setLastScrollY(currentScrollY)
		}

		window.addEventListener('scroll', handleScroll, { passive: true })
		
		return () => window.removeEventListener('scroll', handleScroll)
	}, [lastScrollY])

	const navItems = [
		{ name: "Strona główna", href: "/" },
		{ name: "O Nas", href: "/#oNas" },
		{ name: "Usługi", href: "/#uslugi" },
		{ name: "Dlaczego My ?", href: "/#dlaczegoMy" },
		{ name: "Galeria", href: "/#portfolio" },
		{ name: "Kontakt", href: "/kontakt" },
	]

	const isActive = (href) => {
		// Tylko ścieżka bez hasha liczy się jako aktywna
		if (href === '/') {
			return pathname === '/'
		}
		
		if (href === '/kontakt') {
			return pathname === '/kontakt'
		}
		
		// Sekcje z hashem NIE są aktywne (tylko hover)
		return false
	}

	return (
		<nav 
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				showNavbar ? 'translate-y-0' : '-translate-y-full'
			} ${
				isScrolled 
					? 'bg-white/95 backdrop-blur-md shadow-lg' 
					: 'bg-white/90 backdrop-blur-sm shadow-md'
			}`}
		>
			<div className="flex justify-between items-center max-w-[1600px] mx-auto p-6">
				<Link href="/">
					<Image 
						src="/logo.png" 
						alt="logo" 
						width={100} 
						height={100}
						className="hover:scale-105 transition-transform duration-300"
					/>
				</Link>

				<div className="flex items-center gap-10">
					{navItems.map((item) => (
						<Link 
							key={item.href}
							href={item.href}
							className="group relative font-semibold text-[#555555] transition-colors duration-300 hover:text-blue-600"
						>
							{item.name}

							{/* Podkreślenie - zawsze tylko na hover, chyba że to aktywna strona */}
							<span 
								className={`absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 ease-out
									${isActive(item.href) 
										? 'w-full' 
										: 'w-0 group-hover:w-full'
									}`}
							/>
						</Link>
					))}
				</div>

				<div className="flex items-center gap-10 pr-10">
					<a href="tel:+48500000000" className='flex items-center gap-2 hover:scale-105 transition-transform duration-300'>
						<Phone className="w-6 h-6 text-blue-600" />
						<p className='text-[#555555] font-bold'>+48 500 000 000</p>
					</a>

					<Link href="/zamow-sprzatanie">
						<button className="bg-yellow-500 text-white px-6 py-3 rounded-2xl font-bold hover:bg-yellow-600 hover:shadow-lg transition-all duration-300">
							Poproś o bezpłatną wycenę
						</button>
					</Link>
				</div>
			</div>
		</nav>
	)
}