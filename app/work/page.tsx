import React from 'react'
import type { Metadata } from 'next'
import WorkGrid from '@/components/work/WorkGrid'
import CTABanner from '@/components/home/CTABanner'
import AnimatedSection from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Our Work | Production Portfolio',
  description:
    'Explore production web applications, enterprise ERP portals, e-commerce platforms, and lab systems engineered by Evliq Labs.',
  openGraph: {
    title: 'Our Work | Evliq Labs Production Portfolio',
    description:
      'Explore production web applications, enterprise ERP portals, e-commerce platforms, and lab systems engineered by Evliq Labs.',
    type: 'website',
    url: 'https://evliqlabs.com/work',
  },
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-white text-[#1e1e1e] pt-28">
      <div className="container-custom py-12">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
              Shipped Systems
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1e1e1e] tracking-tight mb-4">
              Production Portfolio
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
              Explore custom digital products, web platforms, and enterprise applications shipped to production by our senior engineering team.
            </p>
          </div>
        </AnimatedSection>

        <WorkGrid />
      </div>

      <CTABanner />
    </main>
  )
}
