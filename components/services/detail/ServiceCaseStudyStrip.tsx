'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { projectsData, Project } from '@/lib/projectsData'
import { ArrowRight } from 'lucide-react'

interface ServiceCaseStudyStripProps {
  projectSlugs: string[]
  serviceTitle: string
}

export default function ServiceCaseStudyStrip({
  projectSlugs,
  serviceTitle,
}: ServiceCaseStudyStripProps) {
  // Match projects by comparing sanitized titles against passed slugs
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
  const normalizedSlugs = projectSlugs.map(normalize)

  const matchedProjects = projectsData.filter((p: Project) => {
    const normTitle = normalize(p.title)
    const normSlug = normalize(p.slug)
    return normalizedSlugs.some(
      (s) =>
        normTitle.includes(s) ||
        s.includes(normTitle) ||
        normSlug.includes(s) ||
        s.includes(normSlug)
    )
  })

  const relevantProjects = (matchedProjects.length > 0 ? matchedProjects : projectsData).slice(0, 3)

  return (
    <section className="py-20 bg-white border-b border-black/5">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-2">
              Shipped Production Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e1e1e] tracking-tight">
              Real {serviceTitle} Projects in Action
            </h2>
          </div>
          <Link
            href="/work"
            className="text-xs sm:text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1.5 transition-colors"
          >
            View All {projectsData.length} Portfolio Case Studies &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relevantProjects.map((project: Project) => (
            <a
              key={project.title}
              href={project.link ? project.link : "/work"}
              target={project.link ? "_blank" : undefined}
              rel={project.link ? "noopener noreferrer" : undefined}
              className="group block bg-[#fbfbfd] rounded-apple-xl border border-black/5 overflow-hidden hover:border-black/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/70 text-white backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-[#1e1e1e] mb-1.5 group-hover:text-emerald-600 transition-colors flex items-center justify-between">
                  {project.title}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-600" />
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white text-zinc-600 border border-black/5 font-medium">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                      {project.badge}
                    </span>
                  )}
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white text-zinc-600 border border-black/5 font-medium">
                    {project.mockupType === 'phone' ? 'Mobile App' : 'Web Platform'}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
