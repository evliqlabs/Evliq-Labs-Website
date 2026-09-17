import type { Metadata } from 'next'
import WorkGrid from '@/components/work/WorkGrid'
import CTABanner from '@/components/home/CTABanner'
import AnimatedSection from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Our Work',
  description: "Explore Evliq Labs' portfolio  web apps, mobile apps, AI solutions, and design projects delivered for clients across multiple industries.",
}

export default function WorkPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 overflow-hidden bg-[#1e1e1e]">
        <div className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(34,197,94,0.1) 0%, transparent 100%)' }} />
        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="eyebrow mb-5">Portfolio</div>
            <h1 className="headline-xl text-white mb-6">
              Projects that{' '}
              <span className="gradient-text">speak for themselves</span>
            </h1>
            <p className="subheadline max-w-2xl mx-auto text-zinc-400">
              50+ projects delivered across fintech, healthcare, e-commerce, and more — each crafted with precision and purpose.
            </p>
          </AnimatedSection>
        </div>
      </section>
      <WorkGrid />
      <CTABanner />
    </>
  )
}
