import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Evliq Labs — Sri Lanka\'s Premium Digital Studio',
    template: '%s | Evliq Labs',
  },
  description:
    'Evliq Labs is Sri Lanka\'s premium digital studio specializing in world-class web development, mobile apps, UI/UX design, and AI-powered solutions.',
  keywords: ['web development', 'mobile apps', 'UI/UX design', 'AI solutions', 'Sri Lanka', 'digital studio', 'software company'],
  openGraph: {
    title: 'Evliq Labs — Sri Lanka\'s Premium Digital Studio',
    description: 'Crafting world-class digital experiences that drive real business impact.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#1e1e1e] text-[#f8fafc]" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
