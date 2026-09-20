import React from 'react'
import Link from 'next/link'
import { Code2, Smartphone, Palette, Brain, Cloud, Settings, CheckCircle, Rocket, Layers } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const services = [
  {
    slug: 'mvp-development',
    icon: Rocket,
    title: 'MVP Development for Startups',
    description: 'Rapid 4-to-6 week sprints taking your product from concept to an investor-ready, revenue-capturing digital product with clean GitHub code ownership.',
    features: ['4-6 Week Launch Sprint', 'Clickable Figma Prototype', 'Supabase & PostgreSQL', 'Stripe Monetization & Portals', 'Direct Senior Dev Slack Access', '100% Code & IP Transfer'],
  },
  {
    slug: 'saas-development',
    icon: Layers,
    title: 'SaaS Application Development',
    description: 'Multi-tenant web applications engineered for recurring revenue, isolated workspace data security, subscription billing, and granular team permissions.',
    features: ['Multi-Tenant Data Isolation', 'Automated Stripe Subscriptions', 'Granular RBAC Permissions', 'Async Background Queues', 'Redis Edge Rate Limiting', 'SOC2-Ready Audit Logging'],
  },
  {
    slug: 'web-development',
    icon: Code2,
    title: 'Web Development',
    description: 'Custom web applications built from scratch with Next.js, React, and TypeScript. Fast page loads, clean architecture, and direct collaboration with our lead developers.',
    features: ['Next.js & React Frontend', 'Clean REST & GraphQL APIs', 'Custom Headless CMS', 'E-Commerce Platforms', 'High-Speed Page Loads', 'Zero-Downtime Deployment'],
  },
  {
    slug: 'mobile-apps',
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Cross-platform iOS and Android apps built with React Native and Flutter. Smooth 60fps animations, biometric authentication, and offline-first data sync.',
    features: ['React Native & Flutter', 'iOS App Store & Google Play', 'Offline-First SQLite Sync', 'Push Notifications (FCM/APNs)', 'Camera & Hardware Integrations', 'Real Device Performance'],
  },
  {
    slug: 'ui-ux-design',
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Interface design grounded in real user workflows. We create clickable Figma prototypes and modular design token libraries that translate 1:1 into production code.',
    features: ['User Workflows & Wireframes', 'Interactive Figma Prototypes', 'Production Design Tokens', 'Figma to React Parity', 'Accessibility & Contrast', 'Design System Maintenance'],
  },
  {
    slug: 'ai-automation',
    icon: Brain,
    title: 'AI & Automation',
    description: 'Practical automation that saves real business hours. From invoice PDF extraction into your ERP to 24/7 customer WhatsApp support grounded in your real FAQs.',
    features: ['Grounded RAG (No Hallucination)', 'Document & Invoice OCR', 'WhatsApp & CRM Bots', 'Automated Lead Qualification', 'Internal Process Automation', 'Human-in-the-Loop Controls'],
  },
  {
    slug: 'cloud-solutions',
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Reliable cloud setup on AWS, GCP, and Cloudflare. Automated CI/CD deployments, multi-region caching, and automated backups so your team sleeps peacefully.',
    features: ['AWS, GCP & Cloudflare', 'Dockerized Microservices', 'Automated GitHub CI/CD', 'Automated Daily Backups', 'Real-Time Health Monitoring', 'Sensible Cloud Cost Control'],
  },
  {
    slug: 'tech-consulting',
    icon: Settings,
    title: 'Tech Consulting',
    description: 'Direct architectural strategy and code reviews from senior engineers. We help founders pick the right stack early so they avoid costly rewrites later.',
    features: ['Architecture & Tech Stack Review', 'Code Quality & Security Audits', 'Database Schema Planning', 'Legacy Migration Strategy', 'Engineering Team Hiring Advice', 'Pragmatic Scaling Advice'],
  },
]

export default function ServicesList() {
  return (
    <section id="services-list" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Capabilities"
            title="What we build"
            titleHighlight="and how we work"
            description="We build digital products from the ground up. You work directly with the developers building your software — no middlemen, no corporate fluff."
          />
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14" staggerDelay={0.07}>
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <StaggerItem key={service.title}>
                <div
                  id={service.slug}
                  className="group relative bg-white rounded-apple-xl border border-black/5 shadow-md hover:border-emerald-500/25 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 h-full overflow-hidden scroll-mt-28"
                >
                  {/* Emerald gradient glow on hover / select */}
                  <div
                    className="absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl pointer-events-none"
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
                      <h3 className="text-xl font-bold text-[#1e1e1e] mb-2 tracking-tight group-hover:text-black transition-colors">
                        {service.title}
                      </h3>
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
                        className="inline-flex items-center gap-1.5 text-xs font-bold gradient-text hover:opacity-80 transition-all group-hover:translate-x-1 duration-200"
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