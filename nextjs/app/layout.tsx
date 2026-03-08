import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Space_Mono } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Velvet Bean Docklands | Specialty Coffee & Lunch Melbourne',
  description:
    'Specialty coffee, fresh pastries and healthy lunch options at Level 7, 1000 La Trobe St, Docklands. Open Mon–Fri 7:30am.',
  keywords:
    'cafe docklands, coffee melbourne, velvet bean, specialty coffee, level 7 myer',
  openGraph: {
    title: 'Velvet Bean Docklands | Specialty Coffee & Lunch Melbourne',
    description:
      'Specialty coffee, fresh pastries and healthy lunch options at Level 7, 1000 La Trobe St, Docklands. Open Mon–Fri 7:30am.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://velvetbeandocklands.com.au',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <body className="bg-cream">{children}</body>
    </html>
  )
}
