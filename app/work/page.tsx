import React from 'react'
import type { Metadata } from 'next'
import WorkHero from '@/components/work/WorkHero'
import WorkGrid from '@/components/work/WorkGrid'
import CTABanner from '@/components/home/CTABanner'

export const metadata: Metadata = {
  title: 'Evliq Labs | Our Work',
  description:
    'Explore digital products, web applications, e-commerce platforms, AI systems and custom software built by Evliq Labs.',
  openGraph: {
    title: 'Evliq Labs | Our Work',
    description:
      'Explore digital products, web applications, e-commerce platforms, AI systems and custom software built by Evliq Labs.',
    type: 'website',
    url: 'https://evliqlabs.com/work',
  },
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-white text-[#1e1e1e]">
      <WorkHero />
      <WorkGrid />
      <CTABanner />
    </main>
  )
}
