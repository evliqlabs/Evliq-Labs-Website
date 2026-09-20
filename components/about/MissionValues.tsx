import React from 'react'
import { Code2, ShieldCheck, Video, Lock } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const studioPrinciples = [
  {
    icon: Code2,
    title: 'Engineers, Not Middlemen',
    subtitle: 'Direct Developer Access',
    description:
      'You talk directly to the engineers and designers writing your software. No non-technical account managers playing telephone with your requirements.',
  },
  {
    icon: ShieldCheck,
    title: 'Opinionated on Quality',
    subtitle: 'Battle-Tested Technology',
    description:
      'We avoid volatile hype. We select resilient frameworks—Next.js, TypeScript, PostgreSQL—that protect your company budget and run reliably for years.',
  },
  {
    icon: Video,
    title: 'Weekly Working Demos',
    subtitle: 'Zero Radio Silence',
    description:
      'Every Friday, you receive a working preview link and a concise video walkthrough explaining what our team shipped. You test features as they are built.',
  },
  {
    icon: Lock,
    title: '100% Code Ownership',
    subtitle: 'No Proprietary Lock-In',
    description:
      'From the very first sprint, all code is pushed to your private GitHub repository. Clean commits, typed interfaces, and zero proprietary vendor lock-in.',
  },
]

export default function MissionValues() {
  return (
    <section id="mission-values" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Engineering Philosophy"
            title="How we work"
            titleHighlight="and why we're different"
            description="We build software with craft, transparency, and deep accountability. Here are the core commitments that guide every client partnership."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14" staggerDelay={0.08}>
          {studioPrinciples.map((item) => {
            const Icon = item.icon
            return (
              <StaggerItem key={item.title}>
                <div className="group bg-white rounded-apple-xl border border-black/5 p-8 h-full shadow-sm hover:border-emerald-500/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-[#1e1e1e] group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-emerald-600 flex items-center justify-center mb-6 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
                    <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider block mb-1.5">
                    {item.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-[#1e1e1e] mb-3 tracking-tight group-hover:text-emerald-950 transition-colors">{item.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}