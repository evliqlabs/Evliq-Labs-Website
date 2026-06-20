'use client'

import React, { useState } from 'react'
import { Laptop, Phone, Cpu, Palette, ShoppingCart, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  {
    title: 'FinFlow — Banking Dashboard',
    description: 'A modern financial analytics platform with real-time data, AI-driven insights, and a clean dashboard UI for enterprise.',
    category: 'Web App',
    accent: '#3b82f6',
    accentLight: '#eff6ff',
    icon: Laptop,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)'
  },
  {
    title: 'MedConnect — Healthcare App',
    description: 'Cross-platform mobile app connecting patients with doctors for virtual consultations with appointment booking.',
    category: 'Mobile App',
    accent: '#8b5cf6',
    accentLight: '#f5f3ff',
    icon: Phone,
    mockupType: 'phone',
    mockupBg: 'linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)'
  },
  {
    title: 'ShopAI — E-Commerce Platform',
    description: 'AI-powered e-commerce with personalized recommendations, smart search, and automated inventory.',
    category: 'AI & ML',
    accent: '#3dbe6c',
    accentLight: '#e8f8ee',
    icon: ShoppingCart,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #064e3b 0%, #3dbe6c 100%)'
  },
  {
    title: 'EduPulse — Learning Platform',
    description: 'Interactive e-learning with video courses, quizzes, progress tracking, and a marketplace for course creators.',
    category: 'Web App',
    accent: '#f59e0b',
    accentLight: '#fffbeb',
    icon: Laptop,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #78350f 0%, #f59e0b 100%)'
  },
  {
    title: 'Kinnara — Brand Identity',
    description: 'Complete brand identity redesign for a premium Sri Lankan luxury brand — logo, system, and web presence.',
    category: 'Design',
    accent: '#ec4899',
    accentLight: '#fdf2f8',
    icon: Palette,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #701a75 0%, #ec4899 100%)'
  },
  {
    title: 'LogiTrack — Fleet Management',
    description: 'Real-time fleet management with GPS tracking, route optimization, and analytics for logistics companies.',
    category: 'Web App',
    accent: '#14b8a6',
    accentLight: '#f0fdfa',
    icon: Laptop,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #115e59 0%, #14b8a6 100%)'
  },
  {
    title: 'FoodieGo — Delivery App',
    description: 'Feature-rich food delivery app with real-time tracking, restaurant discovery, and loyalty rewards.',
    category: 'Mobile App',
    accent: '#f97316',
    accentLight: '#fff7ed',
    icon: Phone,
    mockupType: 'phone',
    mockupBg: 'linear-gradient(135deg, #7c2d12 0%, #f97316 100%)'
  },
  {
    title: 'SentimentPro — AI Analytics',
    description: 'NLP-powered sentiment analysis processing customer reviews and social media to surface business insights.',
    category: 'AI & ML',
    accent: '#6366f1',
    accentLight: '#eef2ff',
    icon: Cpu,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #312e81 0%, #6366f1 100%)'
  },
  {
    title: 'CraftStore — Artisan Marketplace',
    description: 'Bespoke marketplace connecting Sri Lankan artisans with global buyers, with custom storefront builder.',
    category: 'E-Commerce',
    accent: '#10b981',
    accentLight: '#ecfdf5',
    icon: ShoppingCart,
    mockupType: 'browser',
    mockupBg: 'linear-gradient(135deg, #065f46 0%, #10b981 100%)'
  },
]

export default function WorkGrid() {
  const [active, setActive] = useState(0)
  const project = projects[active]

  return (
    <section id="work-grid" className="section-padding section-alt">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Portfolio"
            title="Work we're"
            titleHighlight="genuinely proud of"
            description="Every project is an opportunity to do something exceptional. Here's a selection of the work we've delivered."
          />
        </AnimatedSection>

        <AnimatedSection delay={150} className="max-w-5xl mx-auto mt-14">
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
                    <a
                      href="/contact"
                      className="btn-apple-primary gap-2"
                      style={{
                        backgroundColor: '#1d1d1f',
                        color: '#ffffff',
                      }}
                      id={`project-contact-cta-${active}`}
                    >
                      Let&apos;s Build This
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Navigation (Dots & Next/Prev Arrows) */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setActive((a) => (a - 1 + projects.length) % projects.length)}
              id="project-prev-work"
              className="w-10 h-10 rounded-full bg-white border border-apple-border shadow-apple-sm flex items-center justify-center text-apple-gray hover:text-apple-black transition-all hover:scale-105"
              aria-label="Previous Project"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap gap-2 justify-center max-w-[280px] sm:max-w-md">
              {projects.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActive(idx)}
                  id={`project-dot-work-${idx}`}
                  className="transition-all duration-300 rounded-full my-1"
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
              id="project-next-work"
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
