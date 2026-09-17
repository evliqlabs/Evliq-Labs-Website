import type { Metadata } from 'next'
import WorkGrid from '@/components/work/WorkGrid'
import CTABanner from '@/components/home/CTABanner'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Square } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Work | Digital Product Portfolio & Case Studies',
  description:
    "Explore Evliq Labs' portfolio of web apps, mobile apps, ERP systems, and AI solutions delivered for clients across North America, Asia, and Europe.",
  openGraph: {
    title: 'Our Work | Digital Product Portfolio & Case Studies — Evliq Labs',
    description: 'A curated selection of world-class digital products built by Evliq Labs for ambitious businesses worldwide.',
    type: 'website',
  },
}

export default function WorkPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 overflow-hidden bg-[#ffffff]">
        {/* Ambient gradient glow */}
        <div
          className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(79, 70, 229, 0.06) 0%, rgba(0,0,0,0.03) 50%, transparent 100%)' }}
        />

        {/* Subtle dot-grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, #1e1e1e 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="inline-flex items-center gap-1.5 badge mb-6">
              <Square className="w-3.5 h-3.5" />
              Portfolio
            </div>

            <h1 className="headline-xl text-[#1e1e1e] mb-6">
              Projects that{' '}
              <span className="gradient-text">speak for themselves</span>
            </h1>

            <p className="subheadline max-w-2xl mx-auto text-zinc-600">
              Delivered across fintech, healthcare, e-commerce, and beyond, each project is built with precision, craft, and measurable impact.
            </p>
          </AnimatedSection>
        </div>
      </section>
      <WorkGrid />
      <CTABanner />
    </>
  )
}