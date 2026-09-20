import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import ServicesPreview from '@/components/home/ServicesPreview'
import TechStackSection from '@/components/home/TechStackSection'
import FeaturedWork from '@/components/home/FeaturedWork'
import Testimonials from '@/components/home/Testimonials'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Evliq Labs - Global Digital Product Studio | Web, Mobile & AI',
  description:
    'Evliq Labs is a global digital product studio. We build blazing-fast web applications, cross-platform mobile apps, and AI-powered systems that help ambitious brands scale worldwide.',
  openGraph: {
    title: 'Evliq Labs - Global Digital Product Studio | Web, Mobile & AI',
    description: 'We build blazing-fast web applications, mobile apps, and AI-powered systems that help ambitious brands scale globally.',
    url: 'https://evliqlabs.com',
    siteName: 'Evliq Labs',
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <TechStackSection />
      <FeaturedWork />
      <Testimonials />
      <CTABanner />
    </>
  )
}