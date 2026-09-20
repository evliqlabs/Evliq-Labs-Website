import React from 'react'
import { ExternalLink } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ProjectsShowcase from '@/components/work/ProjectsShowcase'
import { projectsData } from '@/lib/projectsData'

export default function FeaturedWork() {
  return (
    <section id="featured-work" className="section-padding bg-[#ffffff]">
      <div className="container-custom">
        <AnimatedSection className="mb-14">
          <SectionHeader
            eyebrow="Featured Work"
            title="Projects we're"
            titleHighlight="proud of"
            description="A curated selection of our best work. Each project built with precision, craft, and measurable results."
            align="center"
          />
        </AnimatedSection>

        {/* Featured Interactive Showcase: All 8 Projects */}
        <AnimatedSection delay={150} className="max-w-5xl mx-auto">
          <ProjectsShowcase idPrefix="featured" />
        </AnimatedSection>

        {/* Quick-Access Grid of All 8 Projects Below Showcase */}
        <AnimatedSection delay={200} className="max-w-5xl mx-auto mt-12 pt-10 border-t border-black/5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                Production Portfolio
              </span>
              <h3 className="text-xl font-bold text-[#1e1e1e] mt-0.5">
                All 8 Systems Shipped to Production
              </h3>
            </div>
            <span className="text-xs font-semibold text-zinc-400 font-mono">
              Live Systems
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {projectsData.map((p) => (
              <a
                key={p.title}
                href={p.link ? p.link : "#featured-work"}
                target={p.link ? "_blank" : undefined}
                rel={p.link ? "noopener noreferrer" : undefined}
                className="group p-3.5 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-black/5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                    {p.category}
                  </div>
                  <div className="text-sm font-bold text-[#1e1e1e] mt-1 group-hover:text-emerald-600 transition-colors">
                    {p.title}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400 font-medium">
                  <span>{p.badge ? p.badge : 'Active'}</span>
                  {p.link && <ExternalLink className="w-3 h-3 text-zinc-400 group-hover:text-emerald-600" />}
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}