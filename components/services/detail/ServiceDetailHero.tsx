'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { ServiceDetailData } from '@/lib/servicesData'

interface ServiceDetailHeroProps {
  service: ServiceDetailData
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden bg-white border-b border-black/5">
      {/* Ambient background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[360px] pointer-events-none opacity-40 blur-3xl"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(34, 197, 46, 0.12) 0%, rgba(0,0,0,0.02) 60%, transparent 100%)',
        }}
      />

      <div className="container-custom relative z-10">
        {/* Breadcrumb Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 text-xs font-medium text-zinc-500 mb-6"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-[#1e1e1e] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-zinc-400" />
          <Link href="/services" className="hover:text-[#1e1e1e] transition-colors">
            Services
          </Link>
          <ChevronRight className="w-3 h-3 text-zinc-400" />
          <span className="text-[#1e1e1e] font-semibold">{service.title}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & Positioning */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs font-semibold tracking-wide uppercase mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {service.eyebrow}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1e1e1e] tracking-tight leading-[1.08] mb-6"
            >
              {service.title.split(' ')[0]}{' '}
              <span className="gradient-text">{service.title.split(' ').slice(1).join(' ') || 'Engineering'}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg sm:text-xl font-medium text-zinc-800 leading-snug mb-4"
            >
              {service.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-8 max-w-2xl"
            >
              {service.description}
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                className="btn-apple-primary text-sm px-6 py-3.5 shadow-lg shadow-emerald-500/10 flex items-center gap-2"
              >
                Plan Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#process-story"
                className="btn-apple-ghost text-sm px-6 py-3.5"
              >
                Inspect Development Process &darr;
              </a>
            </motion.div>
          </div>

          {/* Right Column: Key Performance Metrics & Verified Standards */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-[#fbfbfd] rounded-apple-2xl p-7 border border-black/10 shadow-xl relative overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-6">
                <div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Engineering Standards</span>
                  <h2 className="text-base font-bold text-[#1e1e1e]">Studio Delivery Commitments</h2>
                </div>
                <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-500/20 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="space-y-4 mb-6">
                {service.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-4 rounded-xl bg-white border border-black/5 shadow-sm flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{metric.label}</p>
                      <p className="text-xs text-zinc-400">{metric.detail}</p>
                    </div>
                    <span className="text-2xl font-black text-[#1e1e1e] font-mono tracking-tight">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Technologies strip */}
              <div>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2.5">
                  Core Technologies Deployed
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-zinc-100/90 text-zinc-700 text-xs font-medium border border-black/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
