import React from 'react'
import Link from 'next/link'
import { Code2, Smartphone, Palette, Brain, Cloud, Settings, ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Blazing-fast, scalable web applications built with Next.js, React, and TypeScript. From landing pages to complex platforms.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native-quality cross-platform apps for iOS and Android using React Native and Flutter.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Stunning, user-centered design systems and interfaces that convert visitors into loyal customers.',
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    description: 'Intelligent systems powered by machine learning — from chatbots to workflow automation engines.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure, DevOps pipelines, and deployment strategies on AWS, GCP, and Azure.',
  },
  {
    icon: Settings,
    title: 'Tech Consulting',
    description: 'Strategic technical guidance to help you make smart decisions on architecture, tooling, and roadmap.',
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
            titleHighlight="ship great products"
            description="From concept to launch and beyond — we cover the full spectrum of digital product development."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14" staggerDelay={0.07}>
          {services.map((service) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.title}>
                <div className="group bg-white rounded-apple-xl p-8 border border-black/5 shadow-md hover:border-black/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-[#1e1e1e] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-md">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1e1e1e] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        <AnimatedSection className="text-center mt-12" delay={200}>
          <Link
            href="/services"
            id="services-view-all"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e1e1e] hover:underline"
          >
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
