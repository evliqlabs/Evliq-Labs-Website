import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://evliqlabs.com'),
  title: {
    default: 'Evliq Labs — Global Digital Product Studio | Web, Mobile & AI Solutions',
    template: '%s | Evliq Labs',
  },
  description:
    'Evliq Labs is a premier global digital product studio engineering high-performance web applications, native-quality mobile apps, UI/UX design systems, and custom AI solutions for ambitious brands worldwide.',
  keywords: [
    'Evliq Labs',
    'Evliq',
    'Evliq Labs Software',
    'Global digital product studio',
    'Global software development agency',
    'Enterprise web application development',
    'React Native mobile app developers',
    'Custom AI automation solutions',
    'Next.js web development company',
    'UI/UX design systems',
    'Cloud DevOps & infrastructure',
    'SaaS product engineering',
    'Offshore software development',
    'Full stack engineering team',
  ],
  authors: [{ name: 'Evliq Labs', url: 'https://evliqlabs.com' }],
  creator: 'Evliq Labs',
  publisher: 'Evliq Labs',
  alternates: {
    canonical: 'https://evliqlabs.com',
  },
  manifest: '/site.webmanifest',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Evliq Labs — Global Digital Product Studio | Web, Mobile & AI Solutions',
    description: 'We build blazing-fast web applications, mobile apps, and custom AI-powered systems that help ambitious brands scale globally.',
    url: 'https://evliqlabs.com',
    siteName: 'Evliq Labs',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://evliqlabs.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Evliq Labs — Global Digital Product Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Evliq Labs — Global Digital Product Studio',
    description: 'We build blazing-fast web applications, mobile apps, and custom AI-powered systems that help ambitious brands scale globally.',
    images: ['https://evliqlabs.com/og-image.png'],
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
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://evliqlabs.com/#organization',
      'name': 'Evliq Labs',
      'alternateName': 'Evliq Labs Global',
      'url': 'https://evliqlabs.com',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://evliqlabs.com/icon.png',
        'caption': 'Evliq Labs Logo',
      },
      'image': 'https://evliqlabs.com/og-image.png',
      'description': 'Evliq Labs is a global digital product studio engineering web, mobile, UI/UX, and custom AI solutions.',
      'email': 'evliqlabs@gmail.com',
      'sameAs': [
        'https://www.instagram.com/evliqlabs/',
        'https://www.tiktok.com/@evliqlabs',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://evliqlabs.com/#website',
      'url': 'https://evliqlabs.com',
      'name': 'Evliq Labs',
      'publisher': {
        '@id': 'https://evliqlabs.com/#organization',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://evliqlabs.com/#service',
      'name': 'Evliq Labs — Global Digital Product Studio',
      'url': 'https://evliqlabs.com',
      'priceRange': '$$$$',
      'areaServed': 'Worldwide',
      'knowsAbout': [
        'Software Engineering',
        'Web Application Development',
        'Mobile App Development',
        'UI/UX Interface Design',
        'Artificial Intelligence & Machine Learning',
        'Cloud Infrastructure & DevOps',
      ],
    },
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
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#000000" />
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
