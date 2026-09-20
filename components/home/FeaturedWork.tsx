import React from 'react'
import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ProjectsShowcase from '@/components/work/ProjectsShowcase'
import { projectsData } from '@/lib/projectsData'

export default function FeaturedWork() {
  return (
    <section id="featured-work" className="section-padding bg-[#ffffff]">
      <div className="container-custom">
        <AnimatedSection className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Featured Work"
            title="Projects we're"
            titleHighlight="proud of"
            description="A curated selection of our best work. Each project built with precision, craft, and measurable results."
            align="left"
          />
          <Link
            href="/work"
            id="featured-work-view-all"
            className="group flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold gradient-text"
          >
            View All 8 Projects
            <ArrowRight className="w-4 h-4 text-[#1e1e1e] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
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
            <Link
              href="/work"
              className="text-xs font-semibold text-zinc-600 hover:text-[#1e1e1e] flex items-center gap-1"
            >
              <span>Explore Filterable Grid</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {projectsData.map((p) => (
              <Link
                key={p.title}
                href={p.link ? p.link : "/work"}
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
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}