import React from 'react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import ProjectsShowcase from '@/components/work/ProjectsShowcase'

export default function WorkGrid() {
  return (
    <section id="work-grid" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Portfolio"
            title="Work we're"
            titleHighlight="genuinely proud of"
            description="Every project is an opportunity to do something exceptional. Here is a selection of what we have delivered for clients worldwide."
          />
        </AnimatedSection>

        <AnimatedSection delay={150} className="max-w-5xl mx-auto mt-14">
          <ProjectsShowcase idPrefix="work" />
        </AnimatedSection>
      </div>
    </section>
  )
}


