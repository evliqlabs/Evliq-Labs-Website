'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, Laptop, Phone, ShoppingCart } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  {
    title: 'FinFlow — Banking Dashboard',
    description: 'A modern financial analytics platform with real-time data, AI-driven insights, and clean dashboard UI built for enterprise clients.',
    category: 'Web App',
    accent: '#3b82f6',
    accentLight: '#eff6ff',
    icon: Laptop,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
  },
  {
    title: 'MedConnect — Healthcare App',
    description: 'Cross-platform mobile app connecting patients with doctors for virtual consultations, appointment booking, and medical records.',
    category: 'Mobile App',
    accent: '#8b5cf6',
    accentLight: '#f5f3ff',
    icon: Phone,
    mockupType: 'phone',
    mockupBg: 'linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)',
  },
  {
    title: 'ShopAI — E-Commerce Platform',
    description: 'AI-powered e-commerce with personalized recommendations, smart search, and automated inventory management.',
    category: 'AI + E-Commerce',
    accent: '#3dbe6c',
    accentLight: '#e8f8ee',
    icon: ShoppingCart,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #064e3b 0%, #3dbe6c 100%)',
  },
]

export default function FeaturedWork() {
  const [active, setActive] = useState(0)
  const project = projects[active]

  return (
    <section id="featured-work" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Featured Work"
            title="Projects we're"
            titleHighlight="proud of"
            description="A selection of our best work — each built with precision, creativity, and purpose."
            align="left"
          />
          <Link
            href="/work"
            id="featured-work-view-all"
            className="flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>

        <AnimatedSection delay={150} className="max-w-5xl mx-auto">
          {/* Main Showcase Card */}
          <div className="bg-white rounded-apple-2xl shadow-apple-lg border border-apple-border-subtle relative overflow-hidden min-h-[480px] flex flex-col lg:flex-row">
            {/* Color accent top */}
            <div
              className="absolute top-0 left-0 right-0 h-1 z-20 transition-all duration-500"
              style={{ backgroundColor: project.accent }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col lg:flex-row w-full"
              >
                {/* Visual Mockup Column */}
                <div
                  className="w-full lg:w-1/2 min-h-[300px] lg:min-h-full flex items-center justify-center p-8 relative overflow-hidden transition-all duration-500"
                  style={{ background: project.accentLight }}
                >
                  {/* Subtle Background Pattern */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

                  {/* Browser Mockup */}
                  {project.mockupType === 'browser' && (
                    <div className="w-full max-w-[400px] rounded-xl bg-white shadow-apple-lg flex flex-col overflow-hidden border border-apple-border-subtle relative z-10 transition-transform duration-500 hover:scale-102">
                      <div className="h-6 border-b border-apple-border-subtle bg-apple-white flex items-center px-3 gap-1">
                        {['#fc5c57', '#febc2e', '#28c840'].map((color, idx) => (
                          <div key={idx} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                        ))}
                        <div className="flex-grow flex justify-center">
                          <div className="w-32 h-3 bg-apple-border/30 rounded-full" />
                        </div>
                      </div>
                      <div className="h-44 sm:h-52 flex items-center justify-center p-6 relative overflow-hidden" style={{ background: project.mockupBg }}>
                        {/* Styled placeholder graphics inside */}
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]" />
                        <project.icon className="w-16 h-16 text-white/90 relative z-10" />
                        <div className="absolute bottom-4 left-4 right-4 h-8 bg-white/10 rounded-lg backdrop-blur-md border border-white/20" />
                      </div>
                    </div>
                  )}

                  {/* Phone Mockup */}
                  {project.mockupType === 'phone' && (
                    <div className="w-48 h-80 rounded-[36px] bg-apple-black p-2.5 shadow-apple-lg border border-apple-border/20 flex flex-col overflow-hidden relative z-10 transition-transform duration-500 hover:scale-102">
                      {/* Notch / Speaker */}
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-4 bg-apple-black rounded-full z-20 flex items-center justify-center">
                        <div className="w-8 h-1 bg-neutral-800 rounded-full" />
                      </div>
                      <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col items-center justify-center p-6 relative" style={{ background: project.mockupBg }}>
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]" />
                        <project.icon className="w-14 h-14 text-white/90 relative z-10" />
                        <div className="absolute bottom-6 left-4 right-4 h-12 bg-white/10 rounded-xl backdrop-blur-md border border-white/20" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Details Column */}
                <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
                  <div className="mb-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider"
                      style={{ color: project.accent, backgroundColor: project.accentLight }}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3 className="headline-md text-apple-black mb-4 font-bold">
                    {project.title}
                  </h3>

                  <p className="subheadline text-apple-gray mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div>
                    <Link
                      href="/work"
                      className="btn-apple-primary gap-2"
                      style={{
                        backgroundColor: '#1d1d1f',
                        color: '#ffffff',
                      }}
                      id={`project-view-details-${active}`}
                    >
                      View Case Study
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Navigation (Dots & Next/Prev Arrows) */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setActive((a) => (a - 1 + projects.length) % projects.length)}
              id="project-prev"
              className="w-10 h-10 rounded-full bg-white border border-apple-border shadow-apple-sm flex items-center justify-center text-apple-gray hover:text-apple-black transition-all hover:scale-105"
              aria-label="Previous Project"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {projects.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActive(idx)}
                  id={`project-dot-${idx}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: idx === active ? '24px' : '8px',
                    height: '8px',
                    backgroundColor: idx === active ? p.accent : '#d2d2d7',
                  }}
                  aria-label={`Project ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setActive((a) => (a + 1) % projects.length)}
              id="project-next"
              className="w-10 h-10 rounded-full bg-white border border-apple-border shadow-apple-sm flex items-center justify-center text-apple-gray hover:text-apple-black transition-all hover:scale-105"
              aria-label="Next Project"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

