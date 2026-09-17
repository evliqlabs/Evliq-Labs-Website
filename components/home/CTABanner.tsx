import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function CTABanner() {
  return (
    <section id="cta-banner" className="section-padding bg-[#ffffff]">
      <div className="container-custom">
        <AnimatedSection direction="scale">
          <div className="rounded-apple-2xl overflow-hidden bg-[#1e1e1e] border border-black/10 text-center p-14 md:p-20 relative shadow-2xl">
            {/* Ambient subtle light glow behind */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)' }}
            />

            <div className="relative">
              <div className="eyebrow text-zinc-400 mb-5">Let&apos;s Work Together</div>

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
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#1e1e1e] font-semibold text-sm hover:bg-zinc-100 hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  Start Your Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/work"
                  id="cta-view-work"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white/90 text-sm font-medium hover:text-white hover:border-white/40 transition-all duration-200"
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
