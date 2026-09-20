'use client'

import React from 'react'
import Link from 'next/link'
import { Rocket, ShieldCheck, Users2, CheckCircle2, ArrowRight, Clock, Code2 } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

interface ModelCard {
  number: string
  title: string
  eyebrow: string
  icon: React.ElementType
  description: string
  bestFor: string
  duration: string
  pricingType: string
  deliverables: string[]
  ctaText: string
  ctaHref: string
  popular?: boolean
}

const models: ModelCard[] = [
  {
    number: '01',
    title: 'Rapid Startup MVP Sprint',
    eyebrow: 'Fast-Track to Market',
    icon: Rocket,
    description:
      'Turn your validated concept into a working, revenue-ready product in 4 to 6 weeks. We cut out agency fluff and build the core value loop so you can launch to users and pitch investors.',
    bestFor: 'Founders launching V1 or preparing for angel/seed rounds',
    duration: '4 – 6 Weeks',
    pricingType: 'Fixed transparent package',
    deliverables: [
      'Clickable Mobile & Desktop Figma Prototype',
      'Production Next.js / React Native Full-Stack Build',
      'Stripe Checkout & Customer Onboarding Flow',
      '100% Private GitHub Repo & IP Transfer',
      'Weekly working software preview every Friday',
    ],
    ctaText: 'Explore MVP Sprint',
    ctaHref: '/services/mvp-development',
    popular: true,
  },
  {
    number: '02',
    title: 'Fixed-Scope Milestone Delivery',
    eyebrow: 'Predictable & Guaranteed',
    icon: ShieldCheck,
    description:
      'For established companies and brands with defined requirements. We scope the entire architecture upfront, establish phased milestones, and deliver on budget with zero surprise costs.',
    bestFor: 'SMEs, established businesses & custom internal platforms',
    duration: '6 – 16 Weeks',
    pricingType: 'Milestone-based progress billing',
    deliverables: [
      'Product Requirements Document (PRD) & Data ERD',
      'End-to-end bespoke frontend & backend engineering',
      'Staging environment previews before each signoff',
      'Real-device QA, security hardening & domain cutover',
      '30-day post-launch hypercare & bug-fix warranty',
    ],
    ctaText: 'Plan a Fixed-Scope Project',
    ctaHref: '/contact',
  },
  {
    number: '03',
    title: 'Dedicated Engineering Pods',
    eyebrow: 'Scale Your Engineering Velocity',
    icon: Users2,
    description:
      'Embed senior full-stack developers directly into your existing team. Skip the 6-month recruitment cycle and instantly add top-tier engineering horsepower to your GitHub and Slack.',
    bestFor: 'Funded startups & tech teams needing senior developers',
    duration: 'Ongoing (Monthly)',
    pricingType: 'Predictable flat monthly retainer',
    deliverables: [
      'Dedicated senior full-stack engineers (Next.js, Node, Mobile)',
      'Direct integration into your Slack, Jira/Linear & GitHub',
      'Daily standups & continuous pull-request reviews',
      'Full-time 40 hrs/week bandwidth per engineer',
      'Cancel or scale pod size with 30 days notice',
    ],
    ctaText: 'Hire an Engineering Pod',
    ctaHref: '/contact',
  },
]

export default function EngagementModels() {
  return (
    <section id="engagement-models" className="section-padding bg-white border-t border-black/5">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="How We Partner"
            title="Flexible engagement models"
            titleHighlight="built around how you work"
            description="Whether you are an early founder who needs to launch an MVP in 30 days, or a growing company needing a dedicated engineering pod, we have a transparent partnership model tailored to your stage."
          />
        </AnimatedSection>

        {/* Models Grid */}
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-14" staggerDelay={0.08}>
          {models.map((model) => {
            const Icon = model.icon
            return (
              <StaggerItem key={model.number}>
                <div
                  className={`group relative rounded-apple-2xl p-8 border transition-all duration-300 flex flex-col h-full overflow-hidden ${
                    model.popular
                      ? 'bg-[#fbfbfd] border-emerald-500/30 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/20 hover:shadow-2xl hover:-translate-y-1'
                      : 'bg-white border-black/10 shadow-sm hover:border-emerald-500/25 hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  {/* Emerald gradient glow on hover */}
                  <div
                    className="absolute -top-20 -right-20 w-52 h-52 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl pointer-events-none"
                    style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                  />

                  {/* Popular badge */}
                  {model.popular && (
                    <div className="absolute -top-3.5 left-8 bg-[#1e1e1e] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1.5 z-10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Most Requested
                    </div>
                  )}

                  {/* Header */}
                  <div className="relative flex items-start justify-between mb-6 z-10">
                    <div
                      className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 bg-[#1e1e1e] group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-emerald-600"
                    >
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </div>
                    <span className="text-xs font-mono font-bold text-zinc-300">
                      MODEL {model.number}
                    </span>
                  </div>

                  <div className="mb-4">
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">
                      {model.eyebrow}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#1e1e1e] tracking-tight group-hover:text-emerald-950 transition-colors">
                      {model.title}
                    </h3>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                    {model.description}
                  </p>

                  {/* Key metadata pills */}
                  <div className="space-y-2.5 py-4 border-y border-black/5 mb-6 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        Timeline:
                      </span>
                      <span className="font-bold text-[#1e1e1e]">{model.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500 flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-zinc-400" />
                        Structure:
                      </span>
                      <span className="font-bold text-[#1e1e1e]">{model.pricingType}</span>
                    </div>
                    <div className="pt-1 text-[11px] text-zinc-400 leading-tight">
                      Best for: <strong className="text-zinc-600">{model.bestFor}</strong>
                    </div>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="flex-grow mb-8">
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">
                      What is included:
                    </p>
                    <ul className="space-y-2.5">
                      {model.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-700 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Link */}
                  <Link
                    href={model.ctaHref}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2 transition-all duration-200 ${
                      model.popular
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:brightness-105 shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30 hover:translate-y-[-1px]'
                        : 'bg-zinc-100 text-[#1e1e1e] hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-500/20'
                    }`}
                  >
                    {model.ctaText}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Bottom studio guarantee banner */}
        <div className="mt-14 p-6 rounded-apple-xl bg-[#f5f5f7] border border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 flex-shrink-0" />
            <p className="text-xs sm:text-sm text-zinc-700 font-medium">
              Every model includes <strong>100% code ownership</strong>, clean GitHub commits, and direct Slack communication with senior engineers.
            </p>
          </div>
          <Link
            href="/contact"
            className="text-xs font-bold text-[#1e1e1e] hover:text-emerald-600 whitespace-nowrap inline-flex items-center gap-1.5 transition-colors"
          >
            Schedule an Architectural Call &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}
