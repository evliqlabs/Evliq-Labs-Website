import React from 'react'
import { Code2, Smartphone, Palette, Brain, Cloud, Settings, CheckCircle } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'We build blazing-fast, SEO-optimized web applications that scale. From landing pages to complex enterprise platforms, our engineering is built to last.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    features: ['Next.js, React & TypeScript', 'REST & GraphQL APIs', 'CMS integrations', 'E-commerce', 'Performance optimization', 'SEO-first architecture'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Cross-platform apps with native feel. We deliver iOS and Android apps that users love, built with React Native and Flutter.',
    color: 'text-violet-500',
    bg: 'bg-violet-50',
    features: ['React Native & Flutter', 'iOS & Android', 'Offline-first architecture', 'Push notifications', 'App Store deployment', 'Performance profiling'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: "Design that doesn't just look beautiful — it converts. We create user-centered design systems and interfaces grounded in research.",
    color: 'text-pink-500',
    bg: 'bg-pink-50',
    features: ['User research & personas', 'Wireframing & prototyping', 'Design systems', 'Figma component libraries', 'Usability testing', 'Brand identity design'],
  },
  {
    icon: Brain,
    title: 'AI & Automation',
    description: 'Intelligent solutions that give your business a competitive edge. We build custom ML models, LLM integrations, and automated workflows.',
    color: 'text-brand',
    bg: 'bg-brand-light',
    features: ['LLM integration (GPT, Gemini)', 'Custom ML models', 'Recommendation engines', 'AI-powered chatbots', 'Data pipeline automation', 'Predictive analytics'],
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Reliable, scalable cloud infrastructure that keeps your product fast and always available. CI/CD pipelines and monitoring.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-50',
    features: ['AWS, GCP, Azure', 'Docker & Kubernetes', 'CI/CD pipeline setup', 'Infrastructure as Code', 'Monitoring & alerting', 'Cost optimization'],
  },
  {
    icon: Settings,
    title: 'Tech Consulting',
    description: "Strategic guidance to help you make the right technical decisions at every stage. Whether you're starting fresh or scaling up.",
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    features: ['Architecture review', 'Tech stack selection', 'Code & security audits', 'Team augmentation', 'Roadmap planning', 'Vendor evaluation'],
  },
]

export default function ServicesList() {
  return (
    <section id="services-list" className="section-padding section-alt">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Full Service Offering"
            title="End-to-end"
            titleHighlight="digital expertise"
            description="Every service we offer is delivered with the same standard of craft and commitment to your success."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14" staggerDelay={0.07}>
          {services.map((service) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.title}>
                <div className="group bg-white rounded-apple-xl border border-apple-border-subtle shadow-apple hover:shadow-apple-xl hover:-translate-y-1 transition-all duration-350 p-8 h-full">
                  <div className="flex items-start gap-5 mb-6">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center`}>
                      <Icon className={`w-7 h-7 ${service.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-apple-black mb-2">{service.title}</h3>
                      <p className="text-sm text-apple-gray leading-relaxed">{service.description}</p>
                    </div>
                  </div>

                  <div className="border-t border-apple-border-subtle pt-6">
                    <div className="grid grid-cols-2 gap-2.5">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-apple-gray">
                          <CheckCircle className="w-4 h-4 text-brand flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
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
