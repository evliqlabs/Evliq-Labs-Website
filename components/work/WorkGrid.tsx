'use client'

import React, { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const categories = ['All', 'Web App', 'Mobile App', 'AI & ML', 'Design', 'E-Commerce']

const projects = [
  { title: 'FinFlow — Banking Dashboard', description: 'A modern financial analytics platform with real-time data, AI-driven insights, and a clean dashboard UI for enterprise.', tags: ['Next.js', 'TypeScript', 'PostgreSQL'], category: 'Web App', accent: '#3b82f6', accentLight: '#eff6ff', year: '2024' },
  { title: 'MedConnect — Healthcare App', description: 'Cross-platform mobile app connecting patients with doctors for virtual consultations with appointment booking.', tags: ['React Native', 'Node.js', 'AWS'], category: 'Mobile App', accent: '#8b5cf6', accentLight: '#f5f3ff', year: '2024' },
  { title: 'ShopAI — E-Commerce Platform', description: 'AI-powered e-commerce with personalized recommendations, smart search, and automated inventory.', tags: ['React', 'Python', 'TensorFlow'], category: 'AI & ML', accent: '#3dbe6c', accentLight: '#e8f8ee', year: '2023' },
  { title: 'EduPulse — Learning Platform', description: 'Interactive e-learning with video courses, quizzes, progress tracking, and a marketplace for course creators.', tags: ['Next.js', 'Stripe', 'MongoDB'], category: 'Web App', accent: '#f59e0b', accentLight: '#fffbeb', year: '2023' },
  { title: 'Kinnara — Brand Identity', description: 'Complete brand identity redesign for a premium Sri Lankan luxury brand — logo, system, and web presence.', tags: ['Figma', 'Brand Design', 'Web'], category: 'Design', accent: '#ec4899', accentLight: '#fdf2f8', year: '2024' },
  { title: 'LogiTrack — Fleet Management', description: 'Real-time fleet management with GPS tracking, route optimization, and analytics for logistics companies.', tags: ['React', 'Node.js', 'Maps API'], category: 'Web App', accent: '#14b8a6', accentLight: '#f0fdfa', year: '2023' },
  { title: 'FoodieGo — Delivery App', description: 'Feature-rich food delivery app with real-time tracking, restaurant discovery, and loyalty rewards.', tags: ['Flutter', 'Firebase', 'Stripe'], category: 'Mobile App', accent: '#f97316', accentLight: '#fff7ed', year: '2023' },
  { title: 'SentimentPro — AI Analytics', description: 'NLP-powered sentiment analysis processing customer reviews and social media to surface business insights.', tags: ['Python', 'FastAPI', 'BERT'], category: 'AI & ML', accent: '#6366f1', accentLight: '#eef2ff', year: '2024' },
  { title: 'CraftStore — Artisan Marketplace', description: 'Bespoke marketplace connecting Sri Lankan artisans with global buyers, with custom storefront builder.', tags: ['Next.js', 'Shopify API', 'Stripe'], category: 'E-Commerce', accent: '#10b981', accentLight: '#ecfdf5', year: '2024' },
]

export default function WorkGrid() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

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

        {/* Filter pills */}
        <AnimatedSection delay={100} className="flex flex-wrap gap-2 justify-center mt-10 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase().replace(/\s/g, '-')}`}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-pill text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? 'bg-apple-black text-white shadow-apple'
                  : 'bg-white border border-apple-border text-apple-gray hover:text-apple-black hover:border-apple-border shadow-apple-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        <StaggerContainer
          key={active}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.06}
        >
          {filtered.map((project) => (
            <StaggerItem key={project.title}>
              <div className="group bg-white rounded-apple-xl border border-apple-border-subtle shadow-apple hover:shadow-apple-xl hover:-translate-y-1.5 transition-all duration-350 overflow-hidden flex flex-col h-full">
                {/* Header visual */}
                <div
                  className="relative h-36 flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: project.accentLight }}
                >
                  <div className="w-28 h-18 rounded-xl bg-white shadow-apple-sm flex flex-col overflow-hidden border border-apple-border-subtle"
                    style={{ width: '112px', height: '72px' }}>
                    <div className="h-4 border-b border-apple-border-subtle flex items-center px-2.5 gap-1">
                      {['#fc5c57','#febc2e','#28c840'].map((c,j) => (
                        <div key={j} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <div className="flex-1 p-2 space-y-1">
                      <div className="h-1.5 rounded-full w-full" style={{ backgroundColor: `${project.accent}20` }} />
                      <div className="h-1.5 rounded-full w-3/4" style={{ backgroundColor: `${project.accent}15` }} />
                      <div className="grid grid-cols-2 gap-1 mt-1.5">
                        <div className="h-5 rounded-md" style={{ backgroundColor: `${project.accent}12` }} />
                        <div className="h-5 rounded-md" style={{ backgroundColor: `${project.accent}12` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ color: project.accent, backgroundColor: project.accentLight }}
                    >
                      {project.category}
                    </span>
                    <span className="text-xs text-apple-gray2">{project.year}</span>
                  </div>

                  <h3 className="font-semibold text-apple-black mb-2 group-hover:text-brand transition-colors duration-300 text-sm">
                    {project.title}
                  </h3>
                  <p className="text-xs text-apple-gray leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-apple-border-subtle">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-apple-white text-apple-gray border border-apple-border-subtle">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
