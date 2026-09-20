'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ServicePhase } from '@/lib/servicesData'
import { CheckCircle2, ChevronDown, Sparkles } from 'lucide-react'

interface ServiceProcessTimelineProps {
  phases: ServicePhase[]
}

export default function ServiceProcessTimeline({ phases }: ServiceProcessTimelineProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  return (
    <section id="process-story" className="py-20 bg-[#fbfbfd] border-b border-black/5">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            The 7-Stage Delivery Roadmap
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1e1e1e] tracking-tight leading-tight mb-4">
            How Evliq Takes Your Idea to a <span className="gradient-text">Live Production Asset</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            Deterministic milestones. Zero guesswork. Every single sprint ends with a demonstrable, testable release URL.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {phases.map((phase, idx) => {
            const isExpanded = expandedIndex === idx

            return (
              <div
                key={phase.number}
                className={`rounded-apple-xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-white border-emerald-500/40 shadow-xl ring-1 ring-emerald-500/20'
                    : 'bg-white border-black/5 shadow-sm hover:border-black/15 hover:shadow-md'
                }`}
              >
                {/* Header button */}
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  className="w-full p-6 sm:p-7 flex items-center justify-between text-left gap-4"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span
                      className={`text-sm sm:text-base font-black font-mono px-3 py-1.5 rounded-xl border transition-colors ${
                        isExpanded
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                          : 'bg-zinc-100 text-zinc-500 border-black/5'
                      }`}
                    >
                      {phase.number}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#1e1e1e] tracking-tight">
                        {phase.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">{phase.subtitle}</p>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 bg-emerald-50 text-emerald-600' : 'bg-zinc-100 text-zinc-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-black/5 px-6 pb-7 pt-4 bg-[#fbfbfd]"
                    >
                      <p className="text-sm text-zinc-600 leading-relaxed mb-6">{phase.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        {/* Deliverables Checklist */}
                        <div>
                          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-3">
                            Verifiable Sprint Deliverables
                          </span>
                          <ul className="space-y-2">
                            {phase.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Client Business Outcome */}
                        <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-500/20 flex flex-col justify-center">
                          <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1">
                            Client Business Impact
                          </span>
                          <p className="text-xs sm:text-sm font-semibold text-emerald-950 leading-relaxed">
                            {phase.clientOutcome}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
