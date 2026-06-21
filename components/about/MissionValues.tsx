import React from 'react'
import { Target, Heart, Eye, Rocket } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { div } from 'framer-motion/client';

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'To empower businesses of all sizes with premium-quality digital products that create real competitive advantages in a rapidly evolving world.',
    color: 'text-brand',
    bg: 'bg-brand-light',
  },
  {
    icon: Eye,
    title: 'Vision',
    description: "To be recognized as Asia's most trusted digital studio — known not just for what we build, but for the lasting impact we create.",
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Heart,
    title: 'Values',
    description: 'We operate with integrity, curiosity, and deep care for craft. Every project is an opportunity to do something that genuinely matters.',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
]

const principles = [
  { icon: Rocket, title: 'Ship fast, ship right', description: 'We believe in momentum — but never at the cost of quality.' },
  { icon: Target, title: 'Outcome-driven', description: 'We measure success by your results, not our output.' },
  { icon: Heart, title: 'Client-first always', description: 'Your success is our success. Every decision starts with your goals.' },
]

export default function MissionValues() {
  return (
    <section id="mission-values" className="section-padding section-alt">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Who We Are"
            title="Driven by purpose,"
            titleHighlight="grounded in craft"
            description="We're not just building software  we're building futures. Here's what guides everything we do."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14" staggerDelay={0.08}>
          {values.map((item) => {
            const Icon = item.icon
            return (
              <StaggerItem key={item.title}>
                <div className="bg-white rounded-apple-xl border border-apple-border-subtle shadow-apple p-8 h-full hover:shadow-apple-xl hover:-translate-y-1 transition-all duration-350">
                  <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-5`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-apple-black mb-3">{item.title}</h3>
                  <p className="text-sm text-apple-gray leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* How we work */}
        <AnimatedSection delay={200} className="mt-12">
          <div className="bg-white rounded-apple-xl border border-apple-border-subtle shadow-apple p-10 md:p-12">
            <h3 className="text-2xl font-bold text-apple-black mb-8 text-center">How we work</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {principles.map((p) => {
                const Icon = p.icon
                return (
                  <div key={p.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                      <Icon className="w-5 h-5 text-brand" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-apple-black mb-1">{p.title}</h4>
                      <p className="text-sm text-apple-gray leading-relaxed">{p.description}</p>
                    </div>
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

<div>
  
</div>