import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function CTABanner() {
  return (
    <section id="cta-banner" className="section-padding bg-[#1e1e1e]">
      <div className="container-custom">
        <AnimatedSection direction="scale">
          <div className="rounded-apple-2xl overflow-hidden bg-[#252528] border border-white/10 text-center p-14 md:p-20 relative shadow-2xl">
            {/* Subtle green glow behind */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(34,197,94,0.2) 0%, transparent 70%)' }}
            />

            <div className="relative">
              <div className="eyebrow text-brand mb-5">Let&apos;s Work Together</div>

              <h2 className="headline-lg text-white mb-5">
                Ready to build something{' '}
                <span className="gradient-text">extraordinary?</span>
              </h2>

              <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                Whether you have a clear vision or just a seed of an idea — our team is ready to turn it into a world-class digital product.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  id="cta-start-project"
                  className="btn-apple-brand"
                >
                  Start Your Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/work"
                  id="cta-view-work"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-pill border border-white/20 text-white/80 text-sm font-medium hover:text-white hover:border-white/40 transition-all duration-200"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
