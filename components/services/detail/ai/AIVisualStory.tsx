'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain,
  ShieldCheck,
  FileSearch,
  UserCheck,
  Zap,
  FileText,
} from 'lucide-react'

type WorkflowType = 'support' | 'ocr' | 'leads'

export default function AIVisualStory() {
  const [activeWorkflow, setActiveWorkflow] = useState<WorkflowType>('ocr')

  return (
    <div className="space-y-20 py-12">
      {/* 01: THE VERIFIED INTELLIGENCE PIPELINE */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Brain className="w-4 h-4" />
            Practical Architecture (Zero Hallucination)
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            The Verified Intelligence Pipeline: Grounded in Your Company Data
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            We reject the hype of unpredictable AI chat boxes. We build deterministic Retrieval-Augmented Generation (RAG) and document extraction pipelines with strict citation grounding and human approval triggers.
          </p>
        </div>

        {/* 5-Step Pipeline Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-8">
          {[
            {
              step: '01',
              title: 'Raw Business Input',
              desc: 'Customer inquiry, PDF invoice, customs slip, or lead form.',
              icon: FileText,
            },
            {
              step: '02',
              title: 'Verified RAG Ingestion',
              desc: 'Queries verified company vector embeddings (never guesses).',
              icon: FileSearch,
            },
            {
              step: '03',
              title: 'Processing Layer',
              desc: 'Extracts exact JSON fields or crafts context-grounded response.',
              icon: Brain,
            },
            {
              step: '04',
              title: 'Human Review Check',
              desc: 'High-value threshold actions alert an admin for 1-click review.',
              icon: UserCheck,
            },
            {
              step: '05',
              title: 'Automated Execution',
              desc: 'Database updated, WhatsApp sent, accounting ledger reconciled.',
              icon: Zap,
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.step} className="p-5 rounded-2xl bg-[#fbfbfd] border border-black/5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="font-bold text-emerald-600">{item.step}</span>
                  <Icon className="w-4 h-4 text-zinc-500" />
                </div>
                <h5 className="text-xs font-bold text-[#1e1e1e] leading-snug">{item.title}</h5>
                <p className="text-[11px] text-zinc-500 leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* 02: INTERACTIVE USE-CASE SANDBOX */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
              <FileSearch className="w-4 h-4" />
              Real Business Applications
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-2">
              Select a Practical AI Workflow to Preview
            </h3>
            <p className="text-sm text-zinc-600">
              Tested production capabilities implemented for real clients.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-zinc-100 border border-black/5 self-start">
            <button
              onClick={() => setActiveWorkflow('ocr')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                activeWorkflow === 'ocr' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              Document & Invoice OCR
            </button>
            <button
              onClick={() => setActiveWorkflow('support')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                activeWorkflow === 'support' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              RAG Customer Concierge
            </button>
            <button
              onClick={() => setActiveWorkflow('leads')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                activeWorkflow === 'leads' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              24/7 Lead Qualification
            </button>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#fbfbfd] border border-black/10">
          <AnimatePresence mode="wait">
            {activeWorkflow === 'ocr' && (
              <motion.div
                key="ocr"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
              >
                <div className="space-y-3">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Input Photo / PDF</span>
                  <h4 className="text-xl font-bold text-[#1e1e1e]">Supplier Gem Certification Receipt #819</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Camera captures a physical paper certificate. The model extracts carat weight, clarity score, certification lab ID, and supplier tax ID with 99.4% confidence.
                  </p>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-[11px] font-semibold border border-emerald-500/20">
                      GIA Verified
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700 text-[11px] font-mono">
                      Parsed in 0.84s
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-xs overflow-x-auto shadow-2xl border border-zinc-800">
                  <div className="text-zinc-500 pb-2 mb-2 border-b border-zinc-850">
                    {/* Extracted Verified JSON Payload */}
                  </div>
                  <pre>{`{
  "gem_type": "Natural Blue Sapphire",
  "carat_weight": 3.42,
  "cut": "Cushion Modified Brilliant",
  "origin": "Ceylon (Sri Lanka)",
  "lab_report_id": "GIA-24018290",
  "tax_amount_usd": 420.00,
  "confidence_score": 0.994
}`}</pre>
                </div>
              </motion.div>
            )}

            {activeWorkflow === 'support' && (
              <motion.div
                key="support"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
              >
                <div className="space-y-3">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                    Customer WhatsApp Inquiry
                  </span>
                  <h4 className="text-xl font-bold text-[#1e1e1e]">Multi-Language RAG Grounding</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    An overseas buyer asks in Arabic about export shipping permits and customs tariffs. The AI answers strictly from your company&apos;s export document database.
                  </p>
                  <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    Zero Hallucination · Strict citation linking
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-black/10 shadow-md space-y-3">
                  <div className="p-3 rounded-xl bg-zinc-100 text-xs text-zinc-700 max-w-[85%]">
                    &quot;Do you provide insured DHL courier shipping to Zurich with Swiss customs documentation?&quot;
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 text-xs text-emerald-950 max-w-[85%] ml-auto border border-emerald-500/20 space-y-1">
                    <p>
                      &quot;Yes! All gem parcels over $2,000 USD are dispatched with 100% Lloyd&apos;s of London transit insurance via DHL Express with formal Swiss Carnet export papers included.&quot;
                    </p>
                    <span className="text-[10px] text-emerald-700 font-mono block pt-1">
                      Source: Shipping_Policies_2024.pdf (p. 4)
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeWorkflow === 'leads' && (
              <motion.div
                key="leads"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
              >
                <div className="space-y-3">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                    Inbound Lead Scoring
                  </span>
                  <h4 className="text-xl font-bold text-[#1e1e1e]">Autonomous Qualification & CRM Routing</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Evaluates inbound budget, timeframe, and technical requirements. Instantly alerts high-priority sales directors while politely routing smaller requests.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-black/10 shadow-md space-y-2.5 text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-emerald-50 rounded-lg text-emerald-800 font-semibold border border-emerald-500/20">
                    <span>Lead Score: 96/100 (Tier 1 Enterprise)</span>
                    <span className="font-mono">$25,000+ Budget</span>
                  </div>
                  <div className="p-2.5 bg-zinc-50 rounded-lg text-zinc-600">
                    Action: Managing Director notified on WhatsApp with calendar booking link dispatched in 12s.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}
