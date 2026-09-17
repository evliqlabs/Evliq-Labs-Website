'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

const words = ['Web Apps', 'Mobile Apps', 'AI Systems', 'Cloud Platforms', 'SaaS Products']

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
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#1e1e1e] pt-24"
    >
      {/* Subtle radial gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(34, 197, 94, 0.15) 0%, rgba(56, 189, 248, 0.06) 50%, transparent 75%)',
        }}
      />

      <div className="container-custom relative z-10 text-center pt-8 pb-12">
       

        {/* Headline */}
        <motion.h1
          className="headline-xl text-white mb-4 leading-tight"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          We Build
          <br />
           <span className="relative inline-block h-[1.5em] align-bottom min-w-[1ch]" style={{ overflow: 'clip', clipPath: 'inset(0 -100% 0 0)' }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                className="block whitespace-nowrap leading-[1.5em] gradient-text"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{
                  duration: 0.45,
                  ease: [0.25, 0.46, 0.45, 0.94],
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
          className="subheadline max-w-2xl mx-auto mb-6 text-zinc-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Evliq Labs crafts world-class digital products — from blazing-fast web apps to AI-powered systems — designed to elevate your brand and scale your business.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <a href="/work" id="hero-cta-primary" className="btn-apple-primary">
            See Our Work
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="/contact" id="hero-cta-secondary" className="btn-apple-ghost">
            Start a Project
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-8 sm:gap-12 max-w-md mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {[
            { value: '10+', label: 'Projects' },
            { value: '10+', label: 'Clients' },
            { value: '1+', label: 'Years' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="stat-number gradient-text">{value}</div>
              <div className="text-sm text-zinc-400 mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-5 h-5 text-zinc-500" />
      </motion.div>
    </section>
  )
}

