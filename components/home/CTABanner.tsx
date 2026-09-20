import React from 'react'
import Link from 'next/link'
import { ArrowRight, Square } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function CTABanner() {
  return (
    <section id="cta-banner" className="section-padding bg-[#ffffff]">
      <div className="container-custom">
        <AnimatedSection direction="scale">
          <div className="rounded-apple-2xl overflow-hidden bg-[#1e1e1e] border border-black/10 text-center p-14 md:p-20 relative shadow-2xl">
            {/* Ambient gradient glow behind */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[280px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(34, 197, 46, 0.28) 0%, rgba(34, 197, 46, 0.08) 50%, transparent 75%)' }}
            />

            {/* Subtle dot-grid texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.07]"
              style={{
                backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />

            <div className="relative">
              <div className="inline-flex items-center gap-1.5 badge bg-white/10 text-white mb-6" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>
                <Square className="w-3.5 h-3.5" />
                Let&apos;s Work Together
              </div>

              <h2 className="headline-lg text-white mb-5">
                Ready to build something{' '}
                <span className="gradient-text">extraordinary?</span>
              </h2>

              <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                Whether you have a clear vision or just an early idea, our team is ready to turn it into a world-class digital product.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <Link
                  href="/contact"
                  id="cta-start-project"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold text-sm hover:brightness-110 hover:scale-105 transition-all duration-200 shadow-xl shadow-emerald-500/25"
                >
                  Start Your Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/#featured-work"
                  id="cta-view-work"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white/90 text-sm font-medium hover:text-emerald-400 hover:border-emerald-500/40 transition-all duration-200"
                >
                  View Portfolio
                </Link>
              </div>

              {/* Trust strip */}
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-8 border-t border-white/10 text-xs font-medium text-zinc-400">
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Trusted by clients worldwide</span>
                <span className="w-1 h-1 rounded-full bg-emerald-500 hidden sm:block" />
                <span>10+ products shipped</span>
                <span className="w-1 h-1 rounded-full bg-emerald-500 hidden sm:block" />
                <span>Response within 24 hours</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}