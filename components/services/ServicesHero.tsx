import React from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function ServicesHero() {
  return (
    <section id="services-hero" className="relative pt-36 pb-20 overflow-hidden bg-[#ffffff]">
      <div
        className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,0,0,0.04) 0%, transparent 100%)' }}
      />
      <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
        <AnimatedSection>
          <div className="eyebrow mb-5">What We Offer</div>
          <h1 className="headline-xl text-[#1e1e1e] mb-6">
            Services built to{' '}
            <span className="gradient-text">scale your business</span>
          </h1>
          <p className="subheadline max-w-2xl mx-auto text-zinc-600">
            From initial concept to live product — we cover every layer of modern digital product development with world-class expertise.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
