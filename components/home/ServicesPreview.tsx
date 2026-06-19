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
    color: 'text-blue-500',
    iconBg: 'bg-blue-50',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native-quality cross-platform apps for iOS and Android using React Native and Flutter.',
    color: 'text-violet-500',
    iconBg: 'bg-violet-50',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Stunning, user-centered design systems and interfaces that convert visitors into loyal customers.',
    color: 'text-pink-500',
    iconBg: 'bg-pink-50',
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    description: 'Intelligent systems powered by machine learning — from chatbots to workflow automation engines.',
    color: 'text-brand',
    iconBg: 'bg-brand-light',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure, DevOps pipelines, and deployment strategies on AWS, GCP, and Azure.',
    color: 'text-cyan-500',
    iconBg: 'bg-cyan-50',
  },
  {
    icon: Settings,
    title: 'Tech Consulting',
    description: 'Strategic technical guidance to help you make smart decisions on architecture, tooling, and roadmap.',
    color: 'text-orange-500',
    iconBg: 'bg-orange-50',
  },
]

export default function ServicesPreview() {
  return (
    <section id="services-preview" className="section-padding section-alt">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="What We Do"
            title="Everything you need to"
            titleHighlight="ship great products"
            description="From concept to launch and beyond — we cover the full spectrum of digital product development."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14" staggerDelay={0.07}>
          {services.map((service) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.title}>
                <div className="group bg-white rounded-apple-xl p-7 border border-apple-border-subtle shadow-apple hover:shadow-apple-xl hover:-translate-y-1 transition-all duration-350 h-full">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-2xl ${service.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-apple-black mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-apple-gray leading-relaxed">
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
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
          >
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
