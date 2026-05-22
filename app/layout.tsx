import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider'
import { ScrollProgress } from '@/components/scroll-progress'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: 'Focus Zanzibar | Tours & Safaris | Luxury African Adventures',
  description: 'Handcrafted tours and safaris across Zanzibar & Tanzania — built for those who seek more. Experience the Indian Ocean, spice markets, and world-class safaris.',
  keywords: ['Zanzibar tours', 'Tanzania safari', 'Kilimanjaro trek', 'Stone Town', 'luxury travel', 'African adventure', 'Zanzibar safaris'],
  authors: [{ name: 'Focus Zanzibar - Tours & Safaris' }],
  openGraph: {
    title: 'Focus Zanzibar | Tours & Safaris | Luxury African Adventures',
    description: 'Handcrafted tours across Zanzibar & Tanzania — built for those who seek more.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Focus Zanzibar - Tours & Safaris',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Focus Zanzibar Tours & Safaris',
    description: 'Handcrafted tours across Zanzibar & Tanzania',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable} bg-[#0a0a0a]`}>
      <head>
        {/* LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'TravelAgency',
              name: 'Focus Zanzibar Tours & Safaris',
              description: 'Handcrafted tours across Zanzibar & Tanzania',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Nungwi',
                addressRegion: 'Zanzibar',
                addressCountry: 'TZ',
              },
              telephone: '+255655225226',
              priceRange: '$$-$$$',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '500',
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#0a0a0a] text-[#F5F0E8]">
        <SmoothScrollProvider>
          <ScrollProgress />
          {children}
        </SmoothScrollProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
