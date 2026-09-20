import type { Metadata } from 'next'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesList from '@/components/services/ServicesList'
import EngagementModels from '@/components/services/EngagementModels'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Services & Engagement Models | Evliq Labs',
  description:
    'Explore Evliq Labs\' full service offering and flexible engagement models: startup MVP sprints, SaaS engineering, mobile apps, and dedicated engineering pods.',
  openGraph: {
    title: 'Services & Engagement Models - Evliq Labs',
    description: 'Digital product engineering: rapid startup MVP sprints, SaaS platforms, and dedicated engineering pods.',
    type: 'website',
  },
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <EngagementModels />
      <CTABanner />
    </>
  )
}
