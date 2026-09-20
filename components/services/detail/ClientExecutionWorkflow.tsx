'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileCheck,
  Figma,
  Code2,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  Clock,
  Users,
  MessageSquare,
  Lock,
} from 'lucide-react'

interface WorkflowStep {
  id: number
  title: string
  timeline: string
  icon: React.ElementType
  summary: string
  clientAction: string
  evliqDeliverable: string
  keyMilestones: string[]
  toolsUsed: string[]
}

const workflowSteps: WorkflowStep[] = [
  {
    id: 1,
    title: 'Discovery & System Blueprint',
    timeline: 'Days 1–5',
    icon: FileCheck,
    summary:
      'We unpack your business logic, operational requirements, and target goals without technical jargon. We establish the technical scope, entity relationships, and milestone roadmap.',
    clientAction: 'Share project brief, business goals, and existing assets.',
    evliqDeliverable: 'Product Requirement Document (PRD), Entity Relationship Plan & Sprint Schedule.',
    keyMilestones: [
      'Senior Lead Architect technical scoping interview',
      'Database Schema & Data Flow Mapping',
      'Technology Stack Selection (Next.js, Node, Postgres, AWS)',
      'Fixed Milestone & Sprint Delivery Plan',
    ],
    toolsUsed: ['Figma Jam', 'Mermaid Diagrams', 'PostgreSQL ERD', 'GitHub Projects'],
  },
  {
    id: 2,
    title: 'Interactive Design System & Prototype',
    timeline: 'Days 6–12',
    icon: Figma,
    summary:
      'We craft click-through interactive prototypes in Figma before writing backend code. You tap through the complete product experience on your own phone or browser.',
    clientAction: 'Test prototype on your phone/laptop and provide feedback.',
    evliqDeliverable: 'Clickable Figma Prototype & Modular Design System tokens.',
    keyMilestones: [
      'High-Fidelity Mobile & Desktop Wireframes',
      'Brand Harmonized Color Palette & Typography Tokens',
      'Interactive User Flow & Micro-Animation Specs',
      'Design Sign-Off before engineering sprint starts',
    ],
    toolsUsed: ['Figma Pro', 'Tailwind Design System', 'Framer Motion', 'Lottie'],
  },
  {
    id: 3,
    title: 'Agile Engineering & Bi-Weekly Working Demos',
    timeline: 'Weeks 3–6',
    icon: Code2,
    summary:
      'Senior engineers write clean, strictly typed TypeScript & modular components. Every fortnight, we drop a live working preview URL for you to test real features.',
    clientAction: 'Review live preview URLs and leave comments directly in Slack.',
    evliqDeliverable: 'Weekly Working Preview URLs & Private GitHub Repository commits.',
    keyMilestones: [
      'Direct Slack channel with senior lead engineers',
      'Bi-weekly live demo deployment URL',
      'Clean, modular, componentized architecture',
      'Continuous Integration & Continuous Deployment (CI/CD)',
    ],
    toolsUsed: ['Next.js 15', 'TypeScript', 'Prisma / Supabase', 'Vercel / AWS'],
  },
  {
    id: 4,
    title: 'Automated QA, Performance & Security Auditing',
    timeline: 'Week 7',
    icon: ShieldCheck,
    summary:
      'We subject the build to automated end-to-end testing, speed profiling, and security hardening so your system never crashes or leaks user data under high load.',
    clientAction: 'Perform final User Acceptance Testing (UAT) on staging.',
    evliqDeliverable: 'Lighthouse 100 Audit Report & Security Compliance Certificate.',
    keyMilestones: [
      'Automated Cypress & Playwright E2E Test Suite',
      'Lighthouse 100/100 Speed & Accessibility Optimization',
      'OWASP Top 10 Vulnerability Scan & Input Sanitization',
      'Cross-Device & Cross-Browser Validation',
    ],
    toolsUsed: ['Playwright', 'Google Lighthouse', 'Sentry', 'Datadog'],
  },
  {
    id: 5,
    title: 'Zero-Downtime Launch & IP Handoff',
    timeline: 'Week 8',
    icon: Rocket,
    summary:
      'Atomic cutover onto your domain with full telemetry. We transfer 100% full source code ownership, private GitHub repo admin rights, and technical documentation.',
    clientAction: 'Approve final cutover and receive full IP ownership.',
    evliqDeliverable: '100% Full Source Code IP Transfer, DNS Cutover Runbook & 30-Day Support SLA.',
    keyMilestones: [
      'Atomic DNS Cutover with zero downtime',
      'Transfer of all private GitHub repositories & cloud assets',
      'Comprehensive Developer & API Documentation',
      '30-Day Post-Launch Hypercare Support SLA',
    ],
    toolsUsed: ['Cloudflare Edge', 'AWS Route53', 'GitHub Enterprise', 'Vercel Teams'],
  },
]

export default function ClientExecutionWorkflow() {
  const [activeStepId, setActiveStepId] = useState<number>(1)
  const activeStep = workflowSteps.find((s) => s.id === activeStepId) || workflowSteps[0]

  return (
    <section id="client-execution-workflow" className="py-20 md:py-28 bg-[#fbfbfd] border-b border-black/5">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
            Step-by-Step Delivery Process
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1e1e1e] tracking-tight leading-tight mb-4">
            How We Build Your Project
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            From your initial concept brief to global production launch — explore how our senior engineering team executes every phase of your project.
          </p>
        </div>

        {/* Step Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {workflowSteps.map((step) => {
            const Icon = step.icon
            const isActive = activeStepId === step.id
            return (
              <button
                key={step.id}
                onClick={() => setActiveStepId(step.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#1e1e1e] border-emerald-500 text-white shadow-xl translate-y-[-2px]'
                    : 'bg-white border-black/5 text-zinc-700 hover:border-emerald-500/30 hover:bg-emerald-50/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    0{step.id}
                  </span>
                  <span className={`text-[11px] font-medium ${isActive ? 'text-emerald-400' : 'text-zinc-400'}`}>
                    {step.timeline}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-zinc-500'}`} />
                    <h3 className={`text-xs font-bold leading-snug line-clamp-1 ${isActive ? 'text-white' : 'text-[#1e1e1e]'}`}>
                      {step.title}
                    </h3>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Step Detailed View Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-black/10 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Side: Summary & Key Deliverables */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-bold font-mono uppercase tracking-wider">
                    Stage 0{activeStep.id} &bull; {activeStep.timeline}
                  </span>
                  <span className="text-xs text-zinc-500 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" /> Transparent SLA
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
                    {activeStep.title}
                  </h3>
                  <p className="text-base text-zinc-600 leading-relaxed">
                    {activeStep.summary}
                  </p>
                </div>

                {/* Milestones Checklist */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                    Key Execution Milestones
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeStep.keyMilestones.map((milestone, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-zinc-50 border border-black/5 text-xs font-medium text-zinc-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{milestone}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tools & Tech Stack Used */}
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block mb-2">
                    Industry Tools & Infrastructure Used
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeStep.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-mono px-3 py-1 rounded-lg bg-zinc-100 text-zinc-700 border border-black/5 font-semibold"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: Client Responsibilities vs Evliq Deliverables */}
              <div className="lg:col-span-5 bg-[#1e1e1e] rounded-2xl p-6 sm:p-8 text-white space-y-6 shadow-2xl border border-black/10">
                <div className="border-b border-white/10 pb-4">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                    Client & Studio Alignment
                  </span>
                  <h4 className="text-lg font-bold text-white">
                    What Happens in Stage 0{activeStep.id}
                  </h4>
                </div>

                {/* Your Role */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <Users className="w-4 h-4" />
                    Your Role (Client Input)
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                    {activeStep.clientAction}
                  </p>
                </div>

                {/* Evliq Deliverable */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <MessageSquare className="w-4 h-4" />
                    Evliq Deliverable
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                    {activeStep.evliqDeliverable}
                  </p>
                </div>

                {/* Guarantee Banner */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <Lock className="w-3.5 h-3.5" /> 100% IP Handoff Guarantee
                  </span>
                  <span>Evliq Standard</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
