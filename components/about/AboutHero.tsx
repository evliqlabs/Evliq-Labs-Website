import React from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import {  Square } from 'lucide-react'

export default function AboutHero() {
  return (
    <section id="about-hero" className="relative pt-36 pb-20 overflow-hidden bg-[#ffffff]">
      {/* Ambient gradient glow */}
      <div
        className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(79, 70, 229, 0.06) 0%, rgba(0,0,0,0.03) 50%, transparent 100%)' }}
      />

      {/* Subtle dot-grid texture */}
      <div
        className="absolute  inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, #1e1e1e 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="container-custom  relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex  items-center gap-1.5 badge mb-6">
              <Square className="w-3.5 h-3.5" />
              About Evliq Labs
            </div>

            <h1 className="headline-xl text-[#1e1e1e] mb-6">
              We turn bold ideas into{' '}
              <span className="gradient-text">world-class</span>{' '}
              digital products
            </h1>

            <p className="subheadline  max-w-2xl mx-auto mb-14 text-zinc-600">
              Founded with a global mindset, Evliq Labs is a team of engineers, designers, and strategists obsessed with one thing: building software that matters.
            </p>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection delay={150}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { value: '2025', label: 'Founded' },
                { value: '10+', label: 'Projects Shipped' },
                { value: '10+', label: 'Global Clients' },
                { value: '12+', label: 'Team Members' },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="group rounded-apple-xl bg-white border border-black/5 p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-1 hover:border-black/10 transition-all duration-300"
                >
                  <div className="stat-number gradient-text font-extrabold">{value}</div>
                  <div className="text-sm text-zinc-500 font-medium mt-1 group-hover:text-zinc-700 transition-colors duration-300">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}