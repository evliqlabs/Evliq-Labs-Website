import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ProjectsShowcase from '@/components/work/ProjectsShowcase'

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
            View All Work
            <ArrowRight className="w-4 h-4 text-[#1e1e1e] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </AnimatedSection>

        <AnimatedSection delay={150} className="max-w-5xl mx-auto">
          <ProjectsShowcase limit={4} idPrefix="featured" />
        </AnimatedSection>
      </div>
    </section>
  )
}