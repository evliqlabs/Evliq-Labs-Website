'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Layers, ShieldCheck, Monitor } from 'lucide-react'
import { projectsData } from '@/lib/projectsData'

const APPLE_EASE = [0.25, 0.1, 0.25, 1.0] as const

export default function WorkHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-16 md:pt-36 md:pb-20 border-b border-black/5">
      {/* Background emerald ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% -5%, rgba(34, 197, 46, 0.14) 0%, rgba(245, 245, 247, 0.6) 65%, transparent 100%)',
        }}
      />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm"
          >
            <Monitor className="w-3.5 h-3.5 text-emerald-600" />
            Selected Work & Production Portfolio
          </motion.div>

          {/* H1 Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: APPLE_EASE }}
            className="headline-lg text-[#1e1e1e] mb-6 tracking-tight"
          >
            Digital products built for{' '}
            <span className="gradient-text">real businesses.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: APPLE_EASE }}
            className="subheadline max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 leading-relaxed mb-10"
          >
            Explore custom web platforms, e-commerce platforms, enterprise systems, and client portals designed and engineered to production standards by Evliq Labs.
          </motion.p>

          {/* Quick Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: APPLE_EASE }}
            className="inline-flex flex-wrap items-center justify-center gap-6 sm:gap-10 p-4 sm:px-8 sm:py-3.5 rounded-2xl bg-[#fafafb] border border-black/5 text-xs sm:text-sm text-zinc-600 font-medium"
          >
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600" />
              <span><strong className="text-[#1e1e1e] font-bold">{projectsData.length}</strong> Production Systems</span>
            </div>
            <span className="hidden sm:inline text-zinc-300">•</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span><strong className="text-[#1e1e1e] font-bold">100%</strong> Custom Engineered</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
