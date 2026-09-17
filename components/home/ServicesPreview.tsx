import React from 'react'
import Link from 'next/link'
import { Code2, Smartphone, Palette, Brain, Cloud, Settings, ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'High-performance, scalable web applications built with Next.js, React, and TypeScript — engineered for speed, SEO, and long-term maintainability.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native-quality cross-platform apps for iOS and Android, built with React Native and Flutter for a seamless experience on every device.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Research-driven design systems and interfaces crafted to convert — combining visual polish with measurable usability.',
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    description: 'Custom AI-powered systems and workflow automation — from intelligent chatbots to end-to-end process engines that scale with your business.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Resilient cloud infrastructure and CI/CD pipelines on AWS, GCP, and Azure, architected for uptime, security, and effortless scale.',
  },
  {
    icon: Settings,
    title: 'Tech Consulting',
    description: 'Senior-level technical strategy to guide architecture, tooling, and roadmap decisions — so you build the right thing, the right way.',
  },
]

export default function ServicesPreview() {
  return (
    <section id="services-preview" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="What We Do"
            title="Everything you need to"
            titleHighlight="ship world-class products"
            description="Full-spectrum digital product development. From first concept to global launch, delivered by a team that ships."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14" staggerDelay={0.07}>
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.title}>
                <Link
                  href="/services"
                  className="group relative block bg-white rounded-apple-xl p-8 border border-black/5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full overflow-hidden"
                >
                  {/* Gradient glow on hover */}
                  <div
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none"
                    style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                  />

                  {/* Index number */}
                  <span className="absolute top-7 right-8 text-xs font-semibold text-zinc-300 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  {/* Icon */}
                  <div
                    className="relative w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                    style={{ background: 'linear-gradient(135deg, #1e1e1e 0%, #3a3a3d 100%)' }}
                  >
                    <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>

                  <h3 className="text-lg font-bold text-[#1e1e1e] mb-2.5 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Learn more — appears fully on hover */}
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold gradient-text opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        <AnimatedSection className="text-center mt-14" delay={200}>
          <Link
            href="/services"
            id="services-view-all"
            className="btn-apple-ghost"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}