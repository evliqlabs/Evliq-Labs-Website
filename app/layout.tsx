import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://evliqlabs.com'),
  title: {
    default: 'Evliq Labs - Global Digital Product Studio | Web, Mobile & AI',
    template: '%s | Evliq Labs',
  },
  description:
    'Evliq Labs is a global digital product studio. We engineer high-performance web applications, native-quality mobile apps, UI/UX design systems, and custom AI solutions for ambitious brands worldwide.',
  keywords: [
    'Digital product studio',
    'global software agency',
    'web development',
    'mobile app development',
    'UI/UX design',
    'AI solutions',
    'custom AI automation',
    'Next.js development',
    'React Native apps',
    'cloud DevOps',
    'Evliq Labs',
  ],
  authors: [{ name: 'Evliq Labs', url: 'https://evliqlabs.com' }],
  creator: 'Evliq Labs',
  publisher: 'Evliq Labs',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Evliq Labs — Global Digital Product Studio | Web, Mobile & AI',
    description: 'We build blazing-fast web applications, mobile apps, and AI-powered systems that help ambitious brands scale globally.',
    url: 'https://evliqlabs.com',
    siteName: 'Evliq Labs',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo-full.png',
        width: 1200,
        height: 630,
        alt: 'Evliq Labs - Global Digital Product Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Evliq Labs — Global Digital Product Studio',
    description: 'We build blazing-fast web applications, mobile apps, and AI-powered systems that help ambitious brands scale globally.',
    images: ['/logo-full.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  'name': 'Evliq Labs',
  'url': 'https://evliqlabs.com',
  'logo': 'https://evliqlabs.com/logo-full.png',
  'description': 'Global digital product studio specializing in web development, mobile apps, UI/UX design, and custom AI solutions.',
  'email': 'evliqlabs@gmail.com',
  'address': [
    {
      '@type': 'PostalAddress',
      'streetAddress': '2737 W Arthur Ave',
      'addressLocality': 'Chicago',
      'addressRegion': 'IL',
      'postalCode': '60645',
      'addressCountry': 'US',
    },
    {
      '@type': 'PostalAddress',
      'addressLocality': 'Beruwala',
      'addressCountry': 'LK',
    },
  ],
  'sameAs': [
    'https://www.instagram.com/evliqlabs/',
    'https://www.tiktok.com/@evliqlabs',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
        <head>
          <link rel="icon" href="/favicon.ico" />
          <link rel="apple-touch-icon" href="/apple-icon.png" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </head>
      <body className="min-h-full flex flex-col bg-[#ffffff] text-[#1e1e1e]" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
