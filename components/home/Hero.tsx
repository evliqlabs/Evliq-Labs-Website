'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const words = ['Web Apps', 'Mobile Apps', 'AI Systems', 'Cloud Platforms', 'SaaS Products']
const APPLE_EASE = [0.25, 0.1, 0.25, 1.0] as const

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIdx((i) => (i + 1) % words.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden bg-[#ffffff] pt-20"
    >
      {/* Signature Evliq emerald ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% -5%, rgba(34, 197, 46, 0.16) 0%, rgba(245, 245, 247, 0.8) 60%, transparent 100%)',
        }}
      />

      <div className="container-custom relative z-10 text-center pt-4 pb-12">
        {/* Headline */}
        <motion.h1
          className="headline-xl text-[#1e1e1e] mb-5 leading-tight"
          initial={{ opacity: 0, y: 24, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: APPLE_EASE }}
        >
          We Build
          <br />
          <span className="relative inline-block align-bottom min-w-[1ch]" style={{ overflow: 'clip', clipPath: 'inset(0 -100% 0 0)' }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                className="block whitespace-nowrap leading-[1.5em] gradient-text"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{
                  duration: 0.5,
                  ease: APPLE_EASE,
                }}
              >
                {words[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
          <br />
          That Matter
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="subheadline max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: APPLE_EASE }}
        >
          Evliq Labs is an independent digital product studio. We design and build custom web platforms, mobile applications, and commerce systems engineered for real-world reliability.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: APPLE_EASE }}
        >
          <a href="/contact" id="hero-cta-secondary" className="btn-apple-primary">
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link href="/work" id="hero-cta-primary" className="btn-apple-ghost">
            See Our Work
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-8 sm:gap-12 max-w-md mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.46, ease: APPLE_EASE }}
        >
          {[
            { value: '10+', label: 'Projects' },
            { value: '10+', label: 'Clients' },
            { value: '2+', label: 'Years' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="stat-number gradient-text font-extrabold">{value}</div>
              <div className="text-sm text-zinc-500 mt-1 font-medium">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

    
    </section>
  )
}
