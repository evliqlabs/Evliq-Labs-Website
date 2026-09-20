'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Code2, Smartphone, Palette, Brain, Cloud, Settings, CheckCircle, Rocket, Layers, Check, ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

interface ServiceItem {
  slug: string
  category: 'mvp' | 'web-mobile' | 'ai' | 'cloud-consulting'
  icon: any
  title: string
  description: string
  features: string[]
}

const services: ServiceItem[] = [
  {
    slug: 'mvp-development',
    category: 'mvp',
    icon: Rocket,
    title: 'MVP Development for Startups',
    description: 'Rapid 4-to-6 week sprints taking your product from concept to an investor-ready, revenue-capturing digital product with clean GitHub code ownership.',
    features: ['4-6 Week Launch Sprint', 'Clickable Figma Prototype', 'Supabase & PostgreSQL', 'Stripe Monetization & Portals', 'Direct Senior Dev Slack Access', '100% Code & IP Transfer'],
  },
  {
    slug: 'saas-development',
    category: 'mvp',
    icon: Layers,
    title: 'SaaS Application Development',
    description: 'Multi-tenant web applications engineered for recurring revenue, isolated workspace data security, subscription billing, and granular team permissions.',
    features: ['Multi-Tenant Data Isolation', 'Automated Stripe Subscriptions', 'Granular RBAC Permissions', 'Async Background Queues', 'Redis Edge Rate Limiting', 'SOC2-Ready Audit Logging'],
  },
  {
    slug: 'web-development',
    category: 'web-mobile',
    icon: Code2,
    title: 'Web Development',
    description: 'Custom web applications built from scratch with Next.js, React, and TypeScript. Fast page loads, clean architecture, and direct collaboration with our lead developers.',
    features: ['Next.js & React Frontend', 'Clean REST & GraphQL APIs', 'Custom Headless CMS', 'E-Commerce Platforms', 'High-Speed Page Loads', 'Zero-Downtime Deployment'],
  },
  {
    slug: 'mobile-apps',
    category: 'web-mobile',
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Cross-platform iOS and Android apps built with React Native and Flutter. Smooth 60fps animations, biometric authentication, and offline-first data sync.',
    features: ['React Native & Flutter', 'iOS App Store & Google Play', 'Offline-First SQLite Sync', 'Push Notifications (FCM/APNs)', 'Camera & Hardware Integrations', 'Real Device Performance'],
  },
  {
    slug: 'ui-ux-design',
    category: 'web-mobile',
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Interface design grounded in real user workflows. We create clickable Figma prototypes and modular design token libraries that translate 1:1 into production code.',
    features: ['User Workflows & Wireframes', 'Interactive Figma Prototypes', 'Production Design Tokens', 'Figma to React Parity', 'Accessibility & Contrast', 'Design System Maintenance'],
  },
  {
    slug: 'ai-automation',
    category: 'ai',
    icon: Brain,
    title: 'AI & Automation',
    description: 'Practical automation that saves real business hours. From invoice PDF extraction into your ERP to 24/7 customer WhatsApp support grounded in your real FAQs.',
    features: ['Grounded RAG (No Hallucination)', 'Document & Invoice OCR', 'WhatsApp & CRM Bots', 'Automated Lead Qualification', 'Internal Process Automation', 'Human-in-the-Loop Controls'],
  },
  {
    slug: 'cloud-solutions',
    category: 'cloud-consulting',
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Reliable cloud setup on AWS, GCP, and Cloudflare. Automated CI/CD deployments, multi-region caching, and automated backups so your team sleeps peacefully.',
    features: ['AWS, GCP & Cloudflare', 'Dockerized Microservices', 'Automated GitHub CI/CD', 'Automated Daily Backups', 'Real-Time Health Monitoring', 'Sensible Cloud Cost Control'],
  },
  {
    slug: 'tech-consulting',
    category: 'cloud-consulting',
    icon: Settings,
    title: 'Tech Consulting',
    description: 'Direct architectural strategy and code reviews from senior engineers. We help founders pick the right stack early so they avoid costly rewrites later.',
    features: ['Architecture & Tech Stack Review', 'Code Quality & Security Audits', 'Database Schema Planning', 'Legacy Migration Strategy', 'Engineering Team Hiring Advice', 'Pragmatic Scaling Advice'],
  },
]

const categories = [
  { id: 'all', label: 'All Services' },
  { id: 'mvp', label: 'Startups & MVP' },
  { id: 'web-mobile', label: 'Web & Mobile' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'cloud-consulting', label: 'Cloud & Advisory' },
]

export default function ServicesList() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null)

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter(s => s.category === activeCategory)

  return (
    <section id="services-list" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Capabilities"
            title="What we build"
            titleHighlight="and how we work"
            description="We build digital products from the ground up. Select any service below to explore features or start a direct engineering engagement."
          />
        </AnimatedSection>

        {/* Category Filter Tabs Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-10 mb-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1e1e1e] text-white shadow-md'
                    : 'bg-white text-zinc-600 border border-black/5 hover:border-emerald-500/40 hover:text-emerald-700'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Services Grid */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8" staggerDelay={0.07}>
          {filteredServices.map((service, idx) => {
            const Icon = service.icon
            const isSelected = selectedServiceSlug === service.slug

            return (
              <StaggerItem key={service.title}>
                <div
                  id={service.slug}
                  onClick={() => setSelectedServiceSlug(isSelected ? null : service.slug)}
                  className={`group relative bg-white rounded-apple-xl border transition-all duration-300 p-8 h-full overflow-hidden scroll-mt-28 cursor-pointer ${
                    isSelected
                      ? 'border-[#22c52e] shadow-xl ring-2 ring-[#22c52e]/30 bg-emerald-50/20'
                      : 'border-black/5 shadow-md hover:border-[#22c52e]/50 hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  {/* Selection Indicator Badge */}
                  {isSelected && (
                    <span className="absolute top-6 right-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#22c52e] text-white text-[11px] font-bold tracking-wide shadow-sm">
                      <Check className="w-3.5 h-3.5" /> SELECTED SERVICE
                    </span>
                  )}

                  {!isSelected && (
                    <span className="absolute top-7 right-8 text-xs font-semibold text-zinc-300 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  )}

                  <div className="relative flex items-start gap-5 mb-6">
                    <div
                      className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-105 ${
                        isSelected
                          ? 'bg-[#22c52e] text-white shadow-md'
                          : 'bg-[#1e1e1e] text-white group-hover:bg-[#22c52e]'
                      }`}
                    >
                      <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                    <div className="pr-16">
                      <h3 className="text-xl font-bold text-[#1e1e1e] mb-2 tracking-tight group-hover:text-emerald-950 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>

                  <div className="relative border-t border-zinc-100 pt-6">
                    <div className="grid grid-cols-2 gap-2.5">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-zinc-600">
                          <CheckCircle className="w-4 h-4 flex-shrink-0 text-[#22c52e]" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Dedicated Actions */}
                    <div className="mt-6 pt-5 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <Link
                        href={`/services/${service.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 hover:text-[#22c52e] transition-colors"
                      >
                        Inspect Process & Case Studies &rarr;
                      </Link>

                      <Link
                        href="/contact"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#22c52e] text-white text-xs font-bold shadow-sm hover:brightness-105 transition-all"
                      >
                        Start Project <ArrowRight className="w-3.5 h-3.5" />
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