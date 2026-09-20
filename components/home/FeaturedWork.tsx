import React from 'react'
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

        {/* Featured Interactive Showcase: All 8 Projects */}
        <AnimatedSection delay={150} className="max-w-5xl mx-auto">
          <ProjectsShowcase idPrefix="featured" />
        </AnimatedSection>
      </div>
    </section>
  )
}