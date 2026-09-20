'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronRight, ExternalLink, Lock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ServiceDetailData } from '@/lib/servicesData'
import { projectsData, Project } from '@/lib/projectsData'

interface ServiceDetailHeroProps {
  service: ServiceDetailData
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  // Match projects from projectsData based on service.relatedProjects
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
  const normalizedSlugs = (service.relatedProjects || []).map(normalize)

  const matchedProjects = projectsData.filter((p: Project) => {
    const normTitle = normalize(p.title)
    return normalizedSlugs.some((s) => normTitle.includes(s) || s.includes(normTitle))
  })

  const showcaseProjects: Project[] =
    matchedProjects.length > 0 ? matchedProjects : projectsData.slice(0, 3)

  const [activeIndex, setActiveIndex] = useState(0)
  const currentProject = showcaseProjects[activeIndex] || showcaseProjects[0]

  const getDisplayUrl = (url?: string) => {
    if (!url) return `internal-systems.evliqlabs.com/${normalize(currentProject?.title || 'demo')}`
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  }

  return (
    <section className="relative pt-32 pb-20 md:pt-36 md:pb-24 overflow-hidden bg-white border-b border-black/5">
      {/* Ambient background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(34, 197, 46, 0.12) 0%, rgba(0,0,0,0.02) 60%, transparent 100%)',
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines, Description & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6">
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
              className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-[#1e1e1e] tracking-tight leading-[1.08] mb-6"
            >
              {service.title.split(' ')[0]}{' '}
              <span className="gradient-text">
                {service.title.split(' ').slice(1).join(' ') || 'Engineering'}
              </span>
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
              className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-8 max-w-xl"
            >
              {service.description}
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4 mb-8"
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

            {/* Studio Delivery Commitments Strip */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-3 gap-3 pt-6 border-t border-black/5"
            >
              {service.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-3 rounded-xl bg-zinc-50 border border-black/5 hover:border-emerald-500/20 transition-colors"
                >
                  <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                    {metric.label}
                  </div>
                  <div className="text-base font-bold text-[#1e1e1e] font-mono mt-0.5">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-zinc-500 line-clamp-1 mt-0.5">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Visual Production Mockup Window with Real Shipped Images */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              {/* Studio Window Mockup Frame */}
              <div className="bg-[#1e1e1e] rounded-2xl shadow-2xl border border-black/10 overflow-hidden">
                {/* Browser Top Bar */}
                <div className="bg-[#282828] px-4 py-3 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>

                  {/* Address bar pill */}
                  <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-[#1e1e1e] text-[11px] font-mono text-zinc-300 border border-white/5 max-w-[240px] sm:max-w-[300px] truncate">
                    <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{getDisplayUrl(currentProject?.link)}</span>
                  </div>

                  {/* Category Badge & Live Link */}
                  <div className="flex items-center gap-2">
                    {currentProject?.link && (
                      <a
                        href={currentProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-emerald-400 transition-colors p-1"
                        title="Open live production project"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded bg-white/10 text-zinc-300">
                      {currentProject?.category}
                    </span>
                  </div>
                </div>

                {/* Shipped System Screen Image */}
                <div className="relative aspect-[16/10] bg-zinc-900 overflow-hidden group">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProject?.title}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full"
                    >
                      <img
                        src={currentProject?.image}
                        alt={currentProject?.title || 'Production System'}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Production Status Floating Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Shipped System</span>
                    {currentProject?.badge && (
                      <span className="text-emerald-300 font-medium text-[10px] ml-1 pl-1.5 border-l border-white/20">
                        {currentProject.badge}
                      </span>
                    )}
                  </div>

                  {/* Bottom Caption Strip over Image */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-10 text-white flex items-end justify-between">
                    <div>
                      <div className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">
                        Real Shipped Project
                      </div>
                      <div className="text-base sm:text-lg font-bold">
                        {currentProject?.title}
                      </div>
                    </div>
                    {currentProject?.link && (
                      <a
                        href={currentProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-zinc-200 hover:text-emerald-400 flex items-center gap-1 transition-colors px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-sm"
                      >
                        Visit Site <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Interactive Project Switcher Pills (if multiple shipped systems exist) */}
              {showcaseProjects.length > 1 && (
                <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
                  <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider whitespace-nowrap mr-1">
                    Preview System:
                  </span>
                  {showcaseProjects.map((p, idx) => (
                    <button
                      key={p.title}
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1.5 border ${
                        activeIndex === idx
                          ? 'bg-[#1e1e1e] text-white border-black shadow-sm'
                          : 'bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200/80 border-black/5'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          activeIndex === idx ? 'bg-emerald-400' : 'bg-zinc-400'
                        }`}
                      />
                      {p.title}
                    </button>
                  ))}
                </div>
              )}

              {/* Technologies Strip */}
              <div className="mt-4 pt-4 border-t border-black/5 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mr-1">
                  Stack:
                </span>
                {service.technologies.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-zinc-100 text-zinc-700 text-xs font-medium border border-black/5"
                  >
                    {tech}
                  </span>
                ))}
                {service.technologies.length > 6 && (
                  <span className="text-[11px] text-zinc-400 font-medium pl-1">
                    +{service.technologies.length - 6} more
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
