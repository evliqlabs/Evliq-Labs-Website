import React from 'react'
import { Target, Heart, Eye, Rocket } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'To empower businesses of every size with premium-quality digital products that create real, lasting competitive advantage.',
  },
  {
    icon: Eye,
    title: 'Vision',
    description: 'To be recognized as a globally trusted digital studio, known not just for what we build, but for the impact it creates.',
  },
  {
    icon: Heart,
    title: 'Values',
    description: 'We operate with integrity, curiosity, and deep care for craft. Every project is an opportunity to build something that genuinely matters.',
  },
]

const principles = [
  { icon: Rocket, title: 'Ship fast, ship right', description: 'We believe in momentum, but never at the cost of quality.' },
  { icon: Target, title: 'Outcome-driven', description: 'We measure success by your results, not our output.' },
  { icon: Heart, title: 'Client-first always', description: 'Your success is our success. Every decision starts with your goals.' },
]

export default function MissionValues() {
  return (
    <section id="mission-values" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Who We Are"
            title="Driven by purpose,"
            titleHighlight="grounded in craft"
            description="We build more than software. Here's what guides every decision we make."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14" staggerDelay={0.08}>
          {values.map((item) => {
            const Icon = item.icon
            return (
              <StaggerItem key={item.title}>
                <div className="group relative bg-white rounded-apple-xl border border-black/5 shadow-md p-8 h-full overflow-hidden hover:border-black/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  {/* Gradient glow on hover */}
                  <div
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none"
                    style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                  />
                  <div
                    className="relative w-12 h-12 rounded-2xl flex items-center justify-center mb-5 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                    style={{ background: 'linear-gradient(135deg, #1e1e1e 0%, #3a3a3d 100%)' }}
                  >
                    <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="relative text-xl font-bold text-[#1e1e1e] mb-3 tracking-tight">{item.title}</h3>
                  <p className="relative text-sm text-zinc-600 leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* How we work */}
        <AnimatedSection delay={200} className="mt-12">
          <div className="relative bg-white rounded-apple-xl border border-black/5 shadow-md p-10 md:p-12 overflow-hidden">
            {/* Top accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ background: 'linear-gradient(90deg, var(--accent-1), var(--accent-2))' }}
            />

            <div className="text-center mb-10">
              <div className="eyebrow mb-2">Our Approach</div>
              <h3 className="text-2xl font-bold text-[#1e1e1e]">How We Work</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {principles.map((p, idx) => {
                const Icon = p.icon
                return (
                  <div key={p.title} className="relative flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#1e1e1e] flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1e1e1e] mb-1">{p.title}</h4>
                      <p className="text-sm text-zinc-600 leading-relaxed">{p.description}</p>
                    </div>

                    {/* Divider between items on desktop */}
                    {idx < principles.length - 1 && (
                      <div className="hidden md:block absolute -right-4 top-0 bottom-0 w-px bg-black/5" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}