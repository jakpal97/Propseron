import { Geist, Geist_Mono, Poppins, Inter } from 'next/font/google'

import './globals.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
})
const poppins = Poppins({
	subsets: ['latin'],
	weight: ['600', '700', '800'],
	variable: '--font-poppins',
})

const inter = Inter({
	subsets: ['latin'],
	variable: '--font-inter',
})

export const metadata = {
	title: 'Prosperon - Profesjonalne Usługi Sprzątające',
	description: 'Profesjonalne usługi sprzątające - sprzątanie biur, mieszkań i domów',
}

export default function RootLayout({ children }) {
	return (
		<html lang="pl">
			<body className={`${poppins.variable} ${inter.variable} antialiased`}>{children}</body>
		</html>
	)
}
