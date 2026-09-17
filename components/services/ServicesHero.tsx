import React from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function ServicesHero() {
  return (
    <section id="services-hero" className="relative pt-36 pb-24 overflow-hidden bg-[#1e1e1e]">
      <div
        className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(34,197,94,0.1) 0%, transparent 100%)' }}
      />
      <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
        <AnimatedSection>
          <div className="eyebrow mb-5">What We Offer</div>
          <h1 className="headline-xl text-white mb-6">
            Services built to{' '}
            <span className="gradient-text">scale your business</span>
          </h1>
          <p className="subheadline max-w-2xl mx-auto text-zinc-400">
            From initial concept to live product — we cover every layer of modern digital product development with world-class expertise.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
