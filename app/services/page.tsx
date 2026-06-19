import type { Metadata } from 'next'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesList from '@/components/services/ServicesList'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Evliq Labs offers world-class web development, mobile apps, UI/UX design, AI/ML solutions, cloud infrastructure, and tech consulting.',
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <CTABanner />
    </>
  )
}
