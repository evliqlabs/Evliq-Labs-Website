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
        <AnimatedSection className="mb-14">
          <SectionHeader
            eyebrow="Featured Work"
            title="Projects we're"
            titleHighlight="proud of"
            description="A curated selection of our best work. Each project built with precision, craft, and measurable results."
            align="center"
          />
        </AnimatedSection>

        {/* Featured Interactive Showcase */}
        <AnimatedSection delay={150} className="max-w-5xl mx-auto">
          <ProjectsShowcase idPrefix="featured" />

          {/* View All Projects CTA */}
          <div className="mt-12 text-center">
            <Link
              href="/work"
              id="home-view-all-work"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1e1e1e] text-white text-sm font-semibold hover:bg-emerald-600 transition-all duration-200 shadow-lg shadow-black/10 hover:scale-[1.02] active:scale-[0.98]"
            >
              View All Production Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}