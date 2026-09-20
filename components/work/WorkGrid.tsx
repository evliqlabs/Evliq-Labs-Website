'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ExternalLink, ArrowRight, Trophy, LayoutGrid, SlidersHorizontal } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ProjectsShowcase from '@/components/work/ProjectsShowcase'
import { projectsData } from '@/lib/projectsData'

export default function WorkGrid() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [viewMode, setViewMode] = useState<'grid' | 'showcase'>('grid')

  const categories = [
    { label: 'All Projects', value: 'All', count: projectsData.length },
    { label: 'E-Commerce', value: 'E-Commerce', count: projectsData.filter(p => p.category === 'E-Commerce').length },
    { label: 'ERP Systems', value: 'ERP System', count: projectsData.filter(p => p.category === 'ERP System').length },
    { label: 'Portals & Admin', value: 'Portals', count: projectsData.filter(p => p.category === 'Admin Portal' || p.category === 'Lab Portal').length },
  ]

  const filteredProjects = projectsData.filter(project => {
    if (activeCategory === 'All') return true
    if (activeCategory === 'Portals') return project.category === 'Admin Portal' || project.category === 'Lab Portal'
    return project.category === activeCategory
  })

  return (
    <section id="work-grid" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Portfolio"
            title="Work we're"
            titleHighlight="genuinely proud of"
            description="Every project is an opportunity to do something exceptional. Here is our complete collection of systems shipped for clients worldwide."
          />
        </AnimatedSection>

        {/* Category Filter Tabs and View Toggle */}
        <AnimatedSection delay={100} className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value
              return (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#1e1e1e] text-white shadow-md'
                      : 'bg-white text-zinc-600 hover:text-[#1e1e1e] hover:bg-zinc-100 border border-black/5'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              )
            })}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-full border border-black/5 shadow-sm text-xs font-semibold">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#1e1e1e] text-white shadow-sm'
                  : 'text-zinc-600 hover:text-[#1e1e1e]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewMode('showcase')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                viewMode === 'showcase'
                  ? 'bg-[#1e1e1e] text-white shadow-sm'
                  : 'text-zinc-600 hover:text-[#1e1e1e]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Showcase View</span>
            </button>
          </div>
        </AnimatedSection>

        {/* Content View: Grid or Showcase */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {filteredProjects.map((project, index) => (
              <AnimatedSection
                key={project.title}
                delay={index * 60}
                className="group relative bg-white rounded-apple-2xl overflow-hidden border border-black/5 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Browser Mockup Top Window */}
                <div className="p-4 sm:p-6 pb-0 bg-zinc-50 border-b border-black/5">
                  <div className="rounded-xl overflow-hidden shadow-lg border border-black/10 bg-[#18181a]">
                    {/* Browser Chrome Header */}
                    <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#1f1f22] border-b border-white/10">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                      <div className="ml-3 flex-1 max-w-[200px] h-4 rounded bg-[#18181a] border border-white/10 flex items-center justify-center text-[9px] text-zinc-400 font-mono">
                        {project.link ? project.link.replace('https://', '') : `${project.title.toLowerCase().replace(/\s+/g, '')}.evliq.com`}
                      </div>
                    </div>
                    {/* Screenshot Preview */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#18181a]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 50%)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Body Details */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Category & Badge */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider bg-black/5 text-zinc-700 border border-black/5">
                        {project.category}
                      </span>
                      {project.badge && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <Trophy className="w-3 h-3 text-emerald-600" />
                          {project.badge}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold tracking-tight text-[#1e1e1e] mb-2">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1e1e1e] hover:text-emerald-600 transition-colors group/link"
                      >
                        <span>Visit Website</span>
                        <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1e1e1e] hover:text-emerald-600 transition-colors group/link"
                      >
                        <span>Inquire System</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>
                    )}

                    <span className="text-[11px] font-mono text-zinc-400">
                      {project.link ? 'Live in Production' : 'Enterprise Deployment'}
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        ) : (
          <AnimatedSection delay={150} className="max-w-5xl mx-auto mt-10">
            <ProjectsShowcase idPrefix="work" />
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}


