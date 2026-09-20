'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Terminal, Cpu, FileCode2, Layers, Rocket } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ServiceDetailData } from '@/lib/servicesData'

interface ServiceDetailHeroProps {
  service: ServiceDetailData
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  const [activeTab, setActiveTab] = useState<'blueprint' | 'sprint' | 'qa' | 'launch'>('blueprint')

  const deliveryTabs = [
    {
      id: 'blueprint',
      label: '1. Architecture PRD',
      icon: Cpu,
      title: 'Technical Architecture & Sprint Map',
      subtitle: 'Engineered before writing a single line of code',
      items: [
        'Detailed System Entity & Database Schema',
        'API Specs & Endpoint Contracts',
        'Milestone Sprint Schedule & Deliverables',
        'Security & Compliance Guardrails',
      ],
      badge: 'Day 1–5 Blueprint',
    },
    {
      id: 'sprint',
      label: '2. Live Demo Drops',
      icon: Terminal,
      title: 'Bi-Weekly Live Working Releases',
      subtitle: 'Test working software on your own device every fortnight',
      items: [
        'Private GitHub Repo Access & Commit Transparency',
        'Isolated Staging URLs for Immediate Feedback',
        'Slack / Discord Channel with Senior Lead Engineers',
        'Weekly Video Walkthrough & Progress Reports',
      ],
      badge: 'Active Sprint Phase',
    },
    {
      id: 'qa',
      label: '3. QA & Security Audit',
      icon: ShieldCheck,
      title: '100/100 Lighthouse & SOC2 Hardening',
      subtitle: 'Zero compromises on performance, speed, or security',
      items: [
        'Automated Cypress & Playwright E2E Suite',
        'Sub-second Page Load & Performance Profiling',
        'OWASP Top 10 Security & Input Sanitization',
        'Cross-Browser & Multi-Device Compatibility Test',
      ],
      badge: 'Quality Gate',
    },
    {
      id: 'launch',
      label: '4. Zero-Downtime Launch',
      icon: Rocket,
      title: 'Atomic Cutover & 100% IP Handoff',
      subtitle: 'Smooth production deployment with complete source code transfer',
      items: [
        'Atomic DNS Cutover & SSL Infrastructure Setup',
        '100% Full Source Code & IP Ownership Transfer',
        'Comprehensive System Documentation & API Specs',
        '30-Day Hypercare Monitoring & Support SLA',
      ],
      badge: 'Production Launch',
    },
  ] as const

  const currentTabData = deliveryTabs.find((t) => t.id === activeTab) || deliveryTabs[0]

  return (
    <section className="relative pt-32 pb-20 md:pt-36 md:pb-24 overflow-hidden bg-white border-b border-black/5">
      {/* Ambient background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(34, 197, 46, 0.12) 0%, rgba(0,0,0,0.02) 60%, transparent 100%)',
        }}
      />

      <div className="container-custom relative z-10">
        {/* Breadcrumb Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 text-xs font-medium text-zinc-500 mb-6"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-[#1e1e1e] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-zinc-400" />
          <Link href="/services" className="hover:text-[#1e1e1e] transition-colors">
            Services
          </Link>
          <ChevronRight className="w-3 h-3 text-zinc-400" />
          <span className="text-[#1e1e1e] font-semibold">{service.title}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines, Description & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs font-semibold tracking-wide uppercase mb-6"
            >
              {service.eyebrow}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-[#1e1e1e] tracking-tight leading-[1.08] mb-6"
            >
              {service.title.split(' ')[0]}{' '}
              <span className="gradient-text">
                {service.title.split(' ').slice(1).join(' ') || 'Engineering'}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg sm:text-xl font-medium text-zinc-800 leading-snug mb-4"
            >
              {service.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-8 max-w-xl"
            >
              {service.description}
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <Link
                href="/contact"
                className="btn-apple-primary text-sm px-6 py-3.5 shadow-lg shadow-emerald-500/10 flex items-center gap-2"
              >
                Plan Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#client-execution-workflow"
                className="btn-apple-ghost text-sm px-6 py-3.5"
              >
                Inspect Delivery Methodology &darr;
              </a>
            </motion.div>

            {/* Studio Delivery Commitments Strip */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-black/5"
            >
              {service.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-3 rounded-xl bg-zinc-50 border border-black/5 hover:border-emerald-500/20 transition-colors"
                >
                  <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
                    {metric.label}
                  </div>
                  <div className="text-base font-bold text-[#1e1e1e] font-mono mt-0.5">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-zinc-500 line-clamp-1 mt-0.5">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Client Delivery Command Center */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              {/* Studio Window Frame */}
              <div className="bg-[#1e1e1e] rounded-2xl shadow-2xl border border-black/10 overflow-hidden text-white">
                {/* Window Header */}
                <div className="bg-[#282828] px-4 py-3 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-[#1e1e1e] text-[11px] font-mono text-zinc-300 border border-white/5">
                    <Layers className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span>evliq-client-delivery-hub.v2</span>
                  </div>

                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                    Methodology
                  </span>
                </div>

                {/* Tab Switcher Header */}
                <div className="grid grid-cols-2 sm:grid-cols-4 bg-[#141414] border-b border-white/5 text-xs">
                  {deliveryTabs.map((tab) => {
                    const TabIcon = tab.icon
                    const isActive = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as typeof activeTab)}
                        className={`p-3 text-left transition-all border-b-2 flex flex-col justify-between gap-1.5 ${
                          isActive
                            ? 'bg-[#1e1e1e] border-emerald-500 text-white font-semibold'
                            : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                        }`}
                      >
                        <TabIcon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-zinc-500'}`} />
                        <span className="text-[11px] truncate">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Tab Body View */}
                <div className="p-6 sm:p-8 min-h-[340px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTabData.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold">
                          {currentTabData.badge}
                        </span>
                        <span className="text-xs text-zinc-400 font-mono">
                          Evliq Client Standard
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-white tracking-tight mb-1">
                          {currentTabData.title}
                        </h3>
                        <p className="text-xs text-zinc-400">
                          {currentTabData.subtitle}
                        </p>
                      </div>

                      {/* Items List */}
                      <div className="space-y-2.5 pt-2">
                        {currentTabData.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white/5 border border-white/5 text-xs text-zinc-200 hover:border-emerald-500/30 transition-colors"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Window Footer Banner */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <FileCode2 className="w-3.5 h-3.5 text-emerald-400" />
                      Senior Engineer Execution
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      Zero Outsource Code
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
