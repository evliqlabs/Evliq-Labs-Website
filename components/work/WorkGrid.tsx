import React from 'react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ProjectsShowcase from '@/components/work/ProjectsShowcase'

export default function WorkGrid() {
  return (
    <section id="work-grid" className="section-padding bg-[#18181a]">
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
          <ProjectsShowcase idPrefix="work" />
        </AnimatedSection>
      </div>
    </section>
  )
}
