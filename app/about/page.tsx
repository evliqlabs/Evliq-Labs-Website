import type { Metadata } from 'next'
import AboutHero from '@/components/about/AboutHero'
import MissionValues from '@/components/about/MissionValues'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'About Us | Global Digital Product Studio',
  description:
    'Learn about Evliq Labs — a global digital product studio. Discover our mission, core values, and engineering approach to building software that drives real business impact.',
  openGraph: {
    title: 'About Us | Evliq Labs — Global Digital Product Studio',
    description: 'Learn about Evliq Labs, our engineering philosophy, and how we help companies worldwide build world-class digital products.',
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
