import React from 'react'
import Link from 'next/link'
import { Code2, Smartphone, Palette, Brain, Cloud, Settings, CheckCircle } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const services = [
  {
    slug: 'web-development',
    icon: Code2,
    title: 'Web Development',
    description: 'High-performance, SEO-optimized web applications engineered to scale. From marketing sites to complex enterprise platforms, we build systems designed to last.',
    features: ['Next.js, React & TypeScript', 'REST & GraphQL APIs', 'CMS integrations', 'E-commerce platforms', 'Performance optimization', 'SEO-first architecture'],
  },
  {
    slug: 'mobile-apps',
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Cross-platform apps with a genuinely native feel. We ship iOS and Android products built with React Native and Flutter, refined for real-world usage at scale.',
    features: ['React Native & Flutter', 'iOS & Android', 'Offline-first architecture', 'Push notifications', 'App Store deployment', 'Performance profiling'],
  },
  {
    slug: 'ui-ux-design',
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Design that goes beyond aesthetics to drive results. Our design systems and interfaces are grounded in real user research and built to convert.',
    features: ['User research & personas', 'Wireframing & prototyping', 'Design systems', 'Figma component libraries', 'Usability testing', 'Brand identity design'],
  },
  {
    slug: 'ai-automation',
    icon: Brain,
    title: 'AI & Automation',
    description: 'Intelligent systems engineered to give your business a lasting edge. We build custom ML models, LLM integrations, and automated workflows that scale with you.',
    features: ['LLM integration (GPT, Gemini)', 'Custom ML models', 'Recommendation engines', 'AI-powered chatbots', 'Data pipeline automation', 'Predictive analytics'],
  },
  {
    slug: 'cloud-solutions',
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Resilient, scalable infrastructure that keeps your product fast and always available, backed by robust CI/CD pipelines and proactive monitoring.',
    features: ['AWS, GCP, Azure', 'Docker & Kubernetes', 'CI/CD pipeline setup', 'Infrastructure as Code', 'Monitoring & alerting', 'Cost optimization'],
  },
  {
    slug: 'tech-consulting',
    icon: Settings,
    title: 'Tech Consulting',
    description: 'Senior-level technical strategy to guide architecture, tooling, and roadmap decisions — so you build the right thing, the right way.',
    features: ['Architecture review', 'Tech stack selection', 'Code & security audits', 'Team augmentation', 'Roadmap planning', 'Vendor evaluation'],
  },
]

export default function ServicesList() {
  return (
    <section id="services-list" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Full Service Offering"
            title="End-to-end"
            titleHighlight="digital expertise"
            description="One team, every discipline you need. Every engagement is delivered with the same standard of craft, transparency, and commitment to your outcomes."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14" staggerDelay={0.07}>
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.title}>
                <div id={service.slug} className="group relative bg-white rounded-apple-xl border border-black/5 shadow-md hover:border-black/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 h-full overflow-hidden scroll-mt-28">
                  {/* Gradient glow on hover */}
                  <div
                    className="absolute -top-20 -right-20 w-52 h-52 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl pointer-events-none"
                    style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                  />

                  {/* Index number */}
                  <span className="absolute top-7 right-8 text-xs font-semibold text-zinc-300 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="relative flex items-start gap-5 mb-6">
                    <div
                      className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                      style={{ background: 'linear-gradient(135deg, #1e1e1e 0%, #3a3a3d 100%)' }}
                    >
                      <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1e1e1e] mb-2 tracking-tight">{service.title}</h3>
                      <p className="text-sm text-zinc-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>

                  <div className="relative border-t border-zinc-100 pt-6">
                    <div className="grid grid-cols-2 gap-2.5">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-zinc-600">
                          <CheckCircle
                            className="w-4 h-4 flex-shrink-0 transition-colors duration-300 group-hover:text-[color:var(--accent-1)]"
                            style={{ color: '#1e1e1e' }}
                          />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Dedicated Process Page Link */}
                    <div className="mt-6 pt-5 border-t border-zinc-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-400">7-Stage Delivery Roadmap</span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1e1e1e] hover:text-emerald-600 transition-colors group-hover:translate-x-1 duration-200"
                      >
                        Inspect Process & Case Studies &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}