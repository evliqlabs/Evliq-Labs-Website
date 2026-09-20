import React from 'react'
import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { allTechnologies } from '@/lib/allTechnologies'

export default function TechStackSection() {
  // Duplicate array once for seamless infinite sliding string loop in one continuous row
  const slidingRowItems = [...allTechnologies, ...allTechnologies]

  return (
    <section className="w-full py-16 sm:py-24 bg-[#ffffff] border-t border-black/5 overflow-hidden" id="technologies">
      <div className="container-custom">
        {/* Section Header */}
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-10">
          <SectionHeader
            eyebrow="Production Technology Ecosystem"
            title="Battle-Tested Frameworks"
            titleHighlight="Engineered for Scale"
            description="We avoid volatile hype. We select resilient technologies with proven production reliability, enterprise security compliance, and exceptional runtime velocity."
          />
        </AnimatedSection>
      </div>

      {/* SINGLE ROW SLIDING ANIMATION: Real Logo + Word of that Logo (Kept, Cards Removed) */}
      <div className="relative w-full tech-marquee-mask py-4 select-none overflow-hidden">
        <div className="animate-single-row-marquee flex items-center gap-4">
          {slidingRowItems.map((tech, idx) => (
            <div
              key={`tech-logo-word-${tech.name}-${idx}`}
              className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-black/10 shadow-sm hover:border-emerald-500/60 hover:shadow-md hover:scale-105 transition-all duration-200 shrink-0 group cursor-default"
            >
              <div className="w-6 h-6 flex items-center justify-center shrink-0">
                <Image
                  src={tech.src}
                  alt={tech.name}
                  width={20}
                  height={20}
                  unoptimized
                  className="w-5 h-5 object-contain transition-transform duration-200 group-hover:scale-110"
                />
              </div>
              <span className="font-bold text-sm text-[#1e1e1e] tracking-tight whitespace-nowrap group-hover:text-emerald-600 transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
