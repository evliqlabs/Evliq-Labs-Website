'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Rocket,
  Layers,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
} from 'lucide-react'

type SprintWeek = 1 | 2 | 3 | 4

interface WeekData {
  week: SprintWeek
  title: string
  focus: string
  deliverables: string[]
  founderCommitment: string
  outcome: string
}

const sprintWeeks: Record<SprintWeek, WeekData> = {
  1: {
    week: 1,
    title: 'Scope Trimming & Clickable Figma Prototype',
    focus: 'Ruthlessly cutting nice-to-haves and designing an interactive prototype you can test on your phone.',
    deliverables: [
      'Single Killer Feature Definition',
      'Clickable Mobile & Desktop Figma Prototype',
      'Entity Relationship Model (Database schema)',
      'Tech Stack Architecture Blueprint',
    ],
    founderCommitment: '60-minute kickoff + 30-minute design review',
    outcome: 'An investor-ready prototype you can put in front of early users for validation.',
  },
  2: {
    week: 2,
    title: 'Data Architecture & Authentication',
    focus: 'Setting up production-grade PostgreSQL, Google/Apple authentication, and secure row-level security.',
    deliverables: [
      'Supabase / PostgreSQL Schema Migration',
      'Google, Apple & Magic Link Auth',
      'Row-Level Security (RLS) Policy Gates',
      'Private GitHub Repo & Automated CI/CD',
    ],
    founderCommitment: '15-minute Slack check-in',
    outcome: 'A real database and user session layer that never needs rewriting.',
  },
  3: {
    week: 3,
    title: 'Core Value Feature & Stripe Monetization',
    focus: 'Engineering the main loop your users pay for, backed by automated Stripe payment capture.',
    deliverables: [
      'Core Workflow & Logic Implementation',
      'Stripe Checkout & Customer Billing Portal',
      'Transactional Email Onboarding (Resend)',
      'Friday Working Preview URL on Staging',
    ],
    founderCommitment: '20-minute Friday hands-on walkthrough',
    outcome: 'Working software that collects payments and executes the core business logic.',
  },
  4: {
    week: 4,
    title: 'Testing, Edge Deployment & Code Transfer',
    focus: 'Cross-device QA, Vercel edge deployment, domain cutover, and 100% intellectual property transfer.',
    deliverables: [
      'Cross-Browser & Mobile QA Audit',
      'Custom Domain Cutover & SSL Hardening',
      'Real-Time Error Alerting (Sentry)',
      'Full GitHub Code & Architecture Handover',
    ],
    founderCommitment: '45-minute handover & live launch celebration',
    outcome: 'A live, revenue-ready MVP on your domain with 100% code ownership in your hands.',
  },
}

interface ScopeItem {
  id: string
  name: string
  verdict: 'keep' | 'cut'
  rationale: string
  savings: string
}

const scopeItems: ScopeItem[] = [
  {
    id: '1',
    name: '1-Click Stripe Checkout & Billing Portal',
    verdict: 'keep',
    rationale: 'Essential for day-one monetization. Without payment, you cannot validate commercial intent.',
    savings: 'Included in V1',
  },
  {
    id: '2',
    name: 'Multi-Language Internationalization (i18n)',
    verdict: 'cut',
    rationale: 'Translating into 6 languages adds 2 weeks. Validate in your primary market first.',
    savings: 'Saves 2 Weeks',
  },
  {
    id: '3',
    name: 'Frictionless Social Login (Google & Apple)',
    verdict: 'keep',
    rationale: 'Reduces signup drop-off by up to 60% compared to complex password requirements.',
    savings: 'Included in V1',
  },
  {
    id: '4',
    name: 'Custom AI Recommendation Engine',
    verdict: 'cut',
    rationale: 'Rule-based curation works just as well for early users without $5k/mo training costs.',
    savings: 'Saves 3 Weeks',
  },
  {
    id: '5',
    name: 'Real-Time Error Tracking & Analytics',
    verdict: 'keep',
    rationale: 'You must know immediately if a user runs into a bug or abandons the onboarding funnel.',
    savings: 'Included in V1',
  },
]

export default function MVPVisualStory() {
  const [activeWeek, setActiveWeek] = useState<SprintWeek>(1)
  const [scopeFilter, setScopeFilter] = useState<'all' | 'keep' | 'cut'>('all')

  const currentWeek = sprintWeeks[activeWeek]
  const filteredScope = scopeItems.filter(
    (item) => scopeFilter === 'all' || item.verdict === scopeFilter
  )

  return (
    <div id="process-story" className="space-y-16 py-12">
      {/* SECTION 1: THE 4-WEEK SPRINT TIMELINE */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Rocket className="w-4 h-4" />
            Interactive Sprint Map
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            How we take your idea to production in 4 weeks
          </h2>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Click through each week of our rapid MVP sprint. We eliminate bloated agency delays with strict weekly milestones, working preview URLs, and direct engineer communication.
          </p>
        </div>

        {/* Week Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {([1, 2, 3, 4] as SprintWeek[]).map((w) => {
            const isActive = activeWeek === w
            return (
              <button
                key={w}
                onClick={() => setActiveWeek(w)}
                className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1e1e1e] text-white border-[#1e1e1e] shadow-md'
                    : 'bg-[#fbfbfd] text-zinc-700 border-black/5 hover:border-black/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-emerald-400' : 'text-zinc-400'}`}>
                    Week 0{w}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${isActive ? 'bg-white/10 text-white' : 'bg-black/5 text-zinc-500'}`}>
                    Day {(w - 1) * 7 + 1}–{w * 7}
                  </span>
                </div>
                <p className={`text-sm font-bold truncate ${isActive ? 'text-white' : 'text-[#1e1e1e]'}`}>
                  {sprintWeeks[w].title.split('&')[0]}
                </p>
              </button>
            )
          })}
        </div>

        {/* Active Week Details Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeWeek}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="bg-[#fbfbfd] rounded-2xl p-6 md:p-8 border border-black/10"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/5 pb-5 mb-6">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                  Phase 0{currentWeek.week} Sprint Deliverables
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-[#1e1e1e] mt-1">
                  {currentWeek.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-black/5 shadow-sm text-xs font-medium text-zinc-600">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>Founder Time: <strong>{currentWeek.founderCommitment}</strong></span>
              </div>
            </div>

            <p className="text-sm text-zinc-700 leading-relaxed mb-6 font-medium">
              {currentWeek.focus}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {currentWeek.deliverables.map((deliv, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-black/5 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-xs md:text-sm text-zinc-800 font-medium">{deliv}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-500/20 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-xs md:text-sm font-semibold text-emerald-900">
                  Sprint Outcome: {currentWeek.outcome}
                </span>
              </div>
              <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider hidden sm:inline">
                Verified
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* SECTION 2: THE RUTHLESS SCOPE TRIMMING MATRIX */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Layers className="w-4 h-4" />
            Founder Discipline
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            The Scope Trimming Matrix: Launching V1 on Time
          </h2>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Over 70% of startup MVPs stall because non-essential features creep into the backlog. We help you separate what is critical for early traction from features better deferred to V2.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setScopeFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              scopeFilter === 'all'
                ? 'bg-[#1e1e1e] text-white'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            All Evaluated Items
          </button>
          <button
            onClick={() => setScopeFilter('keep')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              scopeFilter === 'keep'
                ? 'bg-emerald-600 text-white'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            Included in V1 Sprint
          </button>
          <button
            onClick={() => setScopeFilter('cut')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              scopeFilter === 'cut'
                ? 'bg-zinc-800 text-white'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            Cut to Save Runway
          </button>
        </div>

        {/* Matrix list */}
        <div className="space-y-3">
          {filteredScope.map((item) => (
            <div
              key={item.id}
              className="p-4 md:p-5 rounded-xl border border-black/5 bg-[#fbfbfd] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                {item.verdict === 'keep' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="text-sm md:text-base font-bold text-[#1e1e1e]">
                    {item.name}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {item.rationale}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 self-end md:self-center flex-shrink-0">
                <span
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
                    item.verdict === 'keep'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-zinc-200 text-zinc-800'
                  }`}
                >
                  {item.savings}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom studio summary */}
        <div className="mt-8 pt-6 border-t border-black/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <span>Average founder savings by following our lean scope model: <strong>5 weeks of runway conserved</strong></span>
          <span className="font-semibold text-[#1e1e1e]">100% intellectual property belongs to you</span>
        </div>
      </section>
    </div>
  )
}
