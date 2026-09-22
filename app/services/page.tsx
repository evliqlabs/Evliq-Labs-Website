import type { Metadata } from 'next'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesList from '@/components/services/ServicesList'
import EngagementModels from '@/components/services/EngagementModels'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Services & Engineering Solutions - Web, Mobile App & AI | Evliq Labs',
  description:
    'Explore Evliq Labs\' engineering services: custom web development, React Native mobile apps, UI/UX design systems, and custom AI automation.',
  alternates: {
    canonical: 'https://evliqlabs.com/services',
  },
  openGraph: {
    title: 'Services & Engineering Solutions | Evliq Labs',
    description: 'Custom software engineering: web applications, mobile apps, UI/UX design, and AI automation.',
    url: 'https://evliqlabs.com/services',
    type: 'website',
  },
}

export default function ServicesPage() {
  return (
    <>
    {/* Pages */}
      <ServicesHero />
      <ServicesList />
      <EngagementModels />
      <CTABanner />
    </>
  )
}
