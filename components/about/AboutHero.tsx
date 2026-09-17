import React from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function AboutHero() {
  return (
    <section id="about-hero" className="relative pt-36 pb-20 overflow-hidden bg-[#ffffff]">
      {/* Subtle top ambient gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,0,0,0.04) 0%, transparent 100%)' }}
      />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="eyebrow mb-5">About Evliq Labs</div>
            <h1 className="headline-xl text-[#1e1e1e] mb-6">
              We turn bold ideas into{' '}
              <span className="gradient-text">world-class</span>{' '}
              digital products
            </h1>
            <p className="subheadline max-w-2xl mx-auto mb-14 text-zinc-600">
              Founded in Sri Lanka with a global mindset, Evliq Labs is a team of passionate engineers, designers, and strategists obsessed with building software that matters.
            </p>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection delay={150}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { value: '2025', label: 'Founded' },
                { value: '10+', label: 'Projects' },
                { value: '10+', label: 'Clients' },
                { value: '12+', label: 'Team Members' },
              ].map(({ value, label }) => (
                <div key={label} className="rounded-apple-xl bg-white border border-black/5 p-6 text-center shadow-md">
                  <div className="stat-number text-[#1e1e1e] font-extrabold">{value}</div>
                  <div className="text-sm text-zinc-500 font-medium mt-1">{label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
