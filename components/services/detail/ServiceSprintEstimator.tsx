'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Zap, Users } from 'lucide-react'

interface TierOption {
  id: string
  name: string
  badge: string
  timeline: string
  team: string
  description: string
  deliverables: string[]
  recommendedFor: string
}

const tiers: TierOption[] = [
  {
    id: 'mvp',
    name: 'Rapid MVP Launch',
    badge: '4–6 Weeks',
    timeline: '4–6 Weeks Sprint',
    team: '1 Lead Engineer + 1 UI/UX Architect',
    description:
      'Engineered for startups and new product initiatives needing to validate core value propositions with live users as fast as possible.',
    deliverables: [
      'Core Web/Mobile Application Build',
      'Clickable Figma Prototype & Micro Design Tokens',
      'PostgreSQL Database & Auth Integration',
      'Vercel / AWS Production Deployment',
      'Full Source Code Repository Ownership',
    ],
    recommendedFor: 'Early-stage startups, rapid concept validation & demo days',
  },
  {
    id: 'scaleup',
    name: 'Scale-Up System',
    badge: '8–12 Weeks (Popular)',
    timeline: '8–12 Weeks Sprint',
    team: '1 Tech Lead + 2 Senior Developers + 1 QA Specialist',
    description:
      'Engineered for growing platforms requiring high performance, complex third-party integrations, custom dashboards, and high security.',
    deliverables: [
      'Full-Spectrum Web / Mobile Platform Architecture',
      'Custom Admin Portal & Analytics Dashboard',
      'Payment Gateway, Webhooks & Third-Party APIs',
      'Automated Playwright/Cypress E2E Testing',
      '100/100 Lighthouse Performance Optimization',
      '30-Day Hypercare Post-Launch SLA',
    ],
    recommendedFor: 'Established brands, SaaS scaling & e-commerce platforms',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Custom Engine',
    badge: '14+ Weeks',
    timeline: '14+ Weeks Dedicated Sprint',
    team: 'Dedicated Senior Engineering Squad + DevOps Specialist',
    description:
      'Bespoke multi-tenant, microservice, or AI automation engine architected for high throughput, strict security, and zero downtime.',
    deliverables: [
      'Multi-Tenant Infrastructure & Role Access Controls',
      'Custom AI Agent & LLM RAG Pipeline (if applicable)',
      'High-Availability Kubernetes / AWS Terraform Setup',
      'SOC2 / GDPR Compliance Hardening & Auditing',
      '24/7 Priority SLA & Continuous Feature Delivery',
    ],
    recommendedFor: 'Enterprise organizations, legacy migrations & AI automation',
  },
]

export default function ServiceSprintEstimator() {
  const [selectedTierId, setSelectedTierId] = useState<string>('scaleup')
  const currentTier = tiers.find((t) => t.id === selectedTierId) || tiers[1]

  return (
    <section className="py-20 md:py-28 bg-white border-b border-black/5">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
            Interactive Scope & Sprint Planner
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1e1e1e] tracking-tight leading-tight mb-4">
            Select Your Project Scope
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            Every project is delivered with 100% full source code IP ownership, direct Slack channels with lead engineers, and weekly working demo releases.
          </p>
        </div>

        {/* Tier Selector Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {tiers.map((tier) => {
            const isSelected = selectedTierId === tier.id
            return (
              <button
                key={tier.id}
                onClick={() => setSelectedTierId(tier.id)}
                className={`p-6 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between relative overflow-hidden ${
                  isSelected
                    ? 'bg-[#1e1e1e] border-emerald-500 text-white shadow-2xl scale-[1.02]'
                    : 'bg-[#fbfbfd] border-black/5 text-zinc-800 hover:border-emerald-500/40 hover:bg-emerald-50/20'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full uppercase ${
                        isSelected
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-zinc-200/70 text-zinc-700'
                      }`}
                    >
                      {tier.badge}
                    </span>
                    <Clock className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-zinc-400'}`} />
                  </div>

                  <h3 className={`text-xl font-bold mb-2 ${isSelected ? 'text-white' : 'text-[#1e1e1e]'}`}>
                    {tier.name}
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 ${isSelected ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {tier.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between text-xs font-semibold">
                  <span className={isSelected ? 'text-emerald-400' : 'text-emerald-600'}>
                    View Delivery Plan &rarr;
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Tier Breakdown Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTier.id}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.3 }}
            className="bg-[#1e1e1e] text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-black/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-2 font-semibold">
                    Delivery Specifications &bull; {currentTier.timeline}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                    {currentTier.name} Execution Plan
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {currentTier.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Guaranteed Deliverables Included
                  </h4>
                  <div className="space-y-2">
                    {currentTier.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-zinc-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-zinc-300 flex items-center gap-3">
                  <Users className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-bold text-white block">Dedicated Team Structure:</span>
                    <span>{currentTier.team}</span>
                  </div>
                </div>
              </div>

              {/* Right Box: Action CTA */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#282828] to-[#1a1a1a] rounded-2xl p-6 sm:p-8 border border-white/10 text-center space-y-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 mb-2">
                  <Zap className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    Ready to Ship Your Project?
                  </h4>
                  <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                    Recommended for: <strong className="text-zinc-200">{currentTier.recommendedFor}</strong>
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="btn-apple-primary w-full py-4 text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  Schedule Engineering Discovery
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="text-[11px] text-zinc-400 font-mono flex items-center justify-center gap-1.5 pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  No obligations &bull; Fixed price & timeline quote
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
