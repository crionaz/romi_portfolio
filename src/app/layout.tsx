import './globals.css'
import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const merriweather = Merriweather({ 
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-merriweather'
})

export const metadata: Metadata = {
  title: 'Romi Chugh - Designer, Entrepreneur & Author',
  description: 'Portfolio of Romi Chugh - A designer by heart, brand man by passion, and marketer by common sense. Author of "The Marketer\'s Compass".',
  keywords: ['marketing', 'branding', 'entrepreneurship', 'design', 'ROMI', 'author'],
  authors: [{ name: 'Romi Chugh' }],
  openGraph: {
    title: 'Romi Chugh - Designer, Entrepreneur & Author',
    description: 'Portfolio of Romi Chugh - A designer by heart, brand man by passion, and marketer by common sense.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="bg-neutral-50 text-neutral-900 antialiased">
        <Navigation />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
