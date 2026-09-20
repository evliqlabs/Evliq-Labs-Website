import type { Metadata } from 'next'
import AboutHero from '@/components/about/AboutHero'
import MissionValues from '@/components/about/MissionValues'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'About Us — Global Digital Product Studio | Evliq Labs',
  description:
    'Discover Evliq Labs — an independent global digital product studio. Learn about our engineering methodology, team values, and client impact.',
  alternates: {
    canonical: 'https://evliqlabs.com/about',
  },
  openGraph: {
    title: 'About Us — Global Digital Product Studio | Evliq Labs',
    description: 'Learn about Evliq Labs, our engineering philosophy, and how we help companies worldwide build world-class digital products.',
    url: 'https://evliqlabs.com/about',
    type: 'website',
  },
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionValues />
      <CTABanner />
    </>
  )
}
