import React from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import {  Square } from 'lucide-react'

export default function AboutHero() {
  return (
    <section id="about-hero" className="relative pt-36 pb-20 overflow-hidden bg-[#ffffff]">
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 border border-black/5 text-xs font-semibold mb-6">
              <Square className="w-3 h-3 text-emerald-600" />
              About Evliq Labs
            </div>

            <h1 className="headline-xl text-[#1e1e1e] mb-6">
              We turn ideas into{' '}
              <span className="text-[#1e1e1e] underline decoration-emerald-500/50 decoration-2 underline-offset-8">
                production-ready
              </span>{' '}
              software
            </h1>

            <p className="subheadline max-w-2xl mx-auto mb-14 text-zinc-600">
              Evliq Labs is an independent digital product studio. We work directly with founders and ambitious brands to build fast web applications, mobile platforms, and business systems designed to last.
            </p>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection delay={150}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { value: '2025', label: 'Founded' },
                { value: '10+', label: 'Projects Shipped' },
                { value: '10+', label: 'Global Clients' },
                { value: '100%', label: 'Code Ownership' },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="group rounded-apple-xl bg-white border border-black/5 p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-black/15 transition-all duration-300"
                >
                  <div className="stat-number text-[#1e1e1e] font-extrabold">{value}</div>
                  <div className="text-xs text-zinc-500 font-medium mt-1">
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