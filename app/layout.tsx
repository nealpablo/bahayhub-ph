import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import '@/styles/globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BahayHub PH | Modern Real Estate Platform',
  description:
    'Discover premium properties across the Philippines with BahayHub PH. Luxury condos, houses, villas, and commercial spaces.',
  keywords: [
    'real estate',
    'properties',
    'Philippines',
    'condominiums',
    'houses',
    'villas',
    'commercial',
  ],
  authors: [{ name: 'BahayHub PH' }],
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: 'https://bahayhub.ph',
    title: 'BahayHub PH | Modern Real Estate Platform',
    description: 'Discover premium properties across the Philippines',
    siteName: 'BahayHub PH',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} font-inter bg-background dark:bg-primary text-text dark:text-white transition-colors duration-300`}
      >
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
