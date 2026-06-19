import type { Metadata } from 'next'
import AboutHero from '@/components/about/AboutHero'
import MissionValues from '@/components/about/MissionValues'
import TeamGrid from '@/components/about/TeamGrid'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Evliq Labs — Sri Lanka\'s premium digital studio. Our mission, values, and the talented team behind every great product we build.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionValues />
      <TeamGrid />
      <CTABanner />
    </>
  )
}
