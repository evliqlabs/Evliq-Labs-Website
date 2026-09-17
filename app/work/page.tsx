import type { Metadata } from 'next'
import WorkGrid from '@/components/work/WorkGrid'
import CTABanner from '@/components/home/CTABanner'
import AnimatedSection from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Our Work',
  description: "Explore Evliq Labs' portfolio web apps, mobile apps, AI solutions, and design projects delivered for clients across multiple industries.",
}

export default function WorkPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 overflow-hidden bg-[#ffffff]">
        <div className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,0,0,0.04) 0%, transparent 100%)' }} />
        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="eyebrow mb-5">Portfolio</div>
            <h1 className="headline-xl text-[#1e1e1e] mb-6">
              Projects that{' '}
              <span className="gradient-text">speak for themselves</span>
            </h1>
            <p className="subheadline max-w-2xl mx-auto text-zinc-600">
              Projects delivered across fintech, healthcare, e-commerce, and more — each crafted with precision and purpose.
            </p>
          </AnimatedSection>
        </div>
      </section>
      <WorkGrid />
      <CTABanner />
    </>
  )
}
