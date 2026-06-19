'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'

const words = ['Web Apps', 'Mobile Apps', 'AI Systems', 'Digital Products']

const techBadges = [
  { label: 'Next.js' },
  { label: 'React Native' },
  { label: 'TypeScript' },
  { label: 'Python / AI' },
  { label: 'Flutter' },
  { label: 'AWS / GCP' },
]

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setWordIdx((i) => (i + 1) % words.length)
        setFade(true)
      }, 350)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white"
    >
      {/* Subtle radial gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(61,190,108,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="container-custom relative z-10 text-center pt-24 pb-12">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <span className="badge-brand">
            <span className="w-1.5 h-1.5 rounded-full bg-brand inline-block" />
            Premium Digital Studio · Sri Lanka
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="headline-xl text-apple-black mb-6"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          We Build
          <br />
          <span
            className="gradient-text"
            style={{
              display: 'inline-block',
              opacity: fade ? 1 : 0,
              transform: fade ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            {words[wordIdx]}
          </span>
          <br />
          That Matter
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="subheadline max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Evliq Labs crafts world-class digital products — from blazing-fast web apps to AI-powered systems — designed to elevate your brand and scale your business.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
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
          className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {[
            { value: '50+', label: 'Projects' },
            { value: '30+', label: 'Clients' },
            { value: '4+', label: 'Years' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="stat-number gradient-text">{value}</div>
              <div className="text-sm text-apple-gray mt-1">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Tech badges ticker */}
        <motion.div
          className="relative overflow-hidden max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <div className="flex gap-3 animate-ticker whitespace-nowrap">
            {[...techBadges, ...techBadges].map((badge, i) => (
              <span key={i} className="badge-neutral flex-shrink-0">{badge.label}</span>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-5 h-5 text-apple-gray2" />
      </motion.div>
    </section>
  )
}
