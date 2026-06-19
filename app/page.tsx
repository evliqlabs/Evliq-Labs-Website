import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import ServicesPreview from '@/components/home/ServicesPreview'
import FeaturedWork from '@/components/home/FeaturedWork'
import Testimonials from '@/components/home/Testimonials'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Evliq Labs — Sri Lanka\'s Premium Digital Studio',
  description:
    'Evliq Labs crafts world-class web apps, mobile apps, UI/UX designs, and AI solutions that drive real business impact. Based in Sri Lanka.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <FeaturedWork />
      <Testimonials />
      <CTABanner />
    </>
  )
}