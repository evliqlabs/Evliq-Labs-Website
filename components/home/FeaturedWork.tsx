import React from 'react'
import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const projects = [
  {
    title: 'FinFlow — Banking Dashboard',
    description: 'A modern financial analytics platform with real-time data, AI-driven insights, and clean dashboard UI built for enterprise clients.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    category: 'Web App',
    accent: '#3b82f6',
    accentLight: '#eff6ff',
  },
  {
    title: 'MedConnect — Healthcare App',
    description: 'Cross-platform mobile app connecting patients with doctors for virtual consultations, appointment booking, and medical records.',
    tags: ['React Native', 'Node.js', 'AWS'],
    category: 'Mobile App',
    accent: '#8b5cf6',
    accentLight: '#f5f3ff',
  },
  {
    title: 'ShopAI — E-Commerce Platform',
    description: 'AI-powered e-commerce with personalized recommendations, smart search, and automated inventory management.',
    tags: ['React', 'Python', 'TensorFlow'],
    category: 'AI + E-Commerce',
    accent: '#3dbe6c',
    accentLight: '#e8f8ee',
  },
]

export default function FeaturedWork() {
  return (
    <section id="featured-work" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Featured Work"
            title="Projects we're"
            titleHighlight="proud of"
            description="A selection of our best work — each built with precision, creativity, and purpose."
            align="left"
          />
          <Link
            href="/work"
            id="featured-work-view-all"
            className="flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {projects.map((project, i) => (
            <StaggerItem key={project.title}>
              <Link
                href="/work"
                className="group block h-full"
                id={`work-card-${i}`}
              >
                <div className="h-full bg-white rounded-apple-xl border border-apple-border-subtle shadow-apple hover:shadow-apple-xl hover:-translate-y-1.5 transition-all duration-350 overflow-hidden flex flex-col">
                  {/* Visual header */}
                  <div
                    className="relative h-44 flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: project.accentLight }}
                  >
                    {/* Mock screen */}
                    <div className="w-36 h-24 rounded-xl bg-white shadow-apple flex flex-col overflow-hidden border border-apple-border-subtle">
                      <div className="h-5 border-b border-apple-border-subtle flex items-center px-3 gap-1">
                        {['#fc5c57','#febc2e','#28c840'].map((c,j) => (
                          <div key={j} className="w-2 h-2 rounded-full" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                      <div className="flex-1 p-2.5 space-y-1.5">
                        <div className="h-1.5 rounded-full w-full" style={{ backgroundColor: `${project.accent}25` }} />
                        <div className="h-1.5 rounded-full w-3/4" style={{ backgroundColor: `${project.accent}20` }} />
                        <div className="grid grid-cols-2 gap-1.5 mt-2">
                          <div className="h-6 rounded-lg" style={{ backgroundColor: `${project.accent}15` }} />
                          <div className="h-6 rounded-lg" style={{ backgroundColor: `${project.accent}15` }} />
                        </div>
                      </div>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: `${project.accent}12` }}>
                      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: project.accent }}>
                        <ExternalLink className="w-4 h-4" />
                        View Case Study
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-xs font-semibold px-3 py-1 rounded-full"
                        style={{ color: project.accent, backgroundColor: project.accentLight }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-semibold text-apple-black mb-2 group-hover:text-brand transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-apple-gray leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-apple-border-subtle">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-apple-white text-apple-gray border border-apple-border-subtle">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
