import React from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function AboutHero() {
  return (
    <section id="about-hero" className="relative pt-36 pb-24 overflow-hidden bg-white">
      {/* Subtle top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(61,190,108,0.05) 0%, transparent 100%)' }}
      />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="eyebrow mb-5">About Evliq Labs</div>
            <h1 className="headline-xl text-apple-black mb-6">
              We turn bold ideas into{' '}
              <span className="gradient-text">world-class</span>{' '}
              digital products
            </h1>
            <p className="subheadline max-w-2xl mx-auto mb-14">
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
                <div key={label} className="rounded-apple-xl bg-apple-white border border-apple-border-subtle p-6 text-center">
                  <div className="stat-number gradient-text">{value}</div>
                  <div className="text-sm text-apple-gray mt-1">{label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
