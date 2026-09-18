import type { Metadata } from 'next'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesList from '@/components/services/ServicesList'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Services | Web Development, Mobile Apps & AI Solutions',
  description:
    'Explore Evliq Labs\' full service offering: high-performance web development, mobile app engineering, UI/UX design systems, AI/ML automation, and cloud DevOps.',
  openGraph: {
    title: 'Services | Web Development, Mobile Apps & AI Solutions - Evliq Labs',
    description: 'Full-spectrum digital product engineering: web apps, mobile apps, UI/UX design systems, and AI automation for global companies.',
    type: 'website',
  },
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
