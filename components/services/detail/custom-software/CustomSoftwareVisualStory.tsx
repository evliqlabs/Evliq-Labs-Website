'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileSpreadsheet,
  MessageSquare,
  FileText,
  CheckCircle2,
  Lock,
  Building,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react'

type ViewMode = 'before' | 'after'
type StaffRole = 'owner' | 'manager' | 'cashier'

export default function CustomSoftwareVisualStory() {
  const [viewMode, setViewMode] = useState<ViewMode>('after')
  const [activeRole, setActiveRole] = useState<StaffRole>('owner')

  return (
    <div className="space-y-20 py-12">
      {/* 01: THE BUSINESS TRANSFORMATION (BEFORE VS AFTER) */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
              <Building className="w-4 h-4" />
              Operational Transformation
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-2">
              From Manual Spreadsheet Chaos to Centralized Command
            </h3>
            <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
              We don’t just write code. We study how your business operates and build software that eliminates manual error, prevents stolen stock, and automates reporting.
            </p>
          </div>

          {/* Toggle Button */}
          <div className="inline-flex p-1 rounded-xl bg-zinc-100 border border-black/5 self-start">
            <button
              onClick={() => setViewMode('before')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
                viewMode === 'before'
                  ? 'bg-amber-100 text-amber-900 shadow-sm border border-amber-300'
                  : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Before Evliq (The Chaos)
            </button>
            <button
              onClick={() => setViewMode('after')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
                viewMode === 'after'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              After Evliq (Single Platform)
            </button>
          </div>
        </div>

        {/* Comparative Viewport */}
        <div className="rounded-2xl border border-black/10 overflow-hidden shadow-inner">
          <AnimatePresence mode="wait">
            {viewMode === 'before' ? (
              <motion.div
                key="before"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-8 bg-amber-50/40 space-y-6"
              >
                <div className="flex items-center justify-between pb-3 border-b border-amber-200/60">
                  <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    How Most Companies Try to Scale (And Bleed Cash)
                  </div>
                  <span className="text-xs font-mono bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                    High Vulnerability · 15+ hrs wasted/wk
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="p-5 bg-white rounded-xl border border-amber-200/80 shadow-sm space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                      <FileSpreadsheet className="w-4 h-4 text-amber-600" />
                      14 Disconnected Excel Sheets
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Inventory is tracked on one sheet, orders on another, wholesale pricing in another file. Formulas break, and nobody knows true stock counts.
                    </p>
                    <span className="text-[11px] text-red-600 font-semibold block">&times; Stock mismatches & lost records</span>
                  </div>

                  <div className="p-5 bg-white rounded-xl border border-amber-200/80 shadow-sm space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                      <MessageSquare className="w-4 h-4 text-amber-600" />
                      WhatsApp Order Confirmations
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Deals and discounts are agreed in private chat threads. Orders get lost, receipts are handwritten, and accounting has to chase salespeople for details.
                    </p>
                    <span className="text-[11px] text-red-600 font-semibold block">&times; Unverified discounts & lost client data</span>
                  </div>

                  <div className="p-5 bg-white rounded-xl border border-amber-200/80 shadow-sm space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                      <FileText className="w-4 h-4 text-amber-600" />
                      End-of-Month Financial Blindness
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Business owners have to wait 3 weeks after the month ends for an accountant to manually reconcile receipts to calculate actual profit.
                    </p>
                    <span className="text-[11px] text-red-600 font-semibold block">&times; Flying blind on real business margins</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="after"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-8 bg-[#fbfbfd] space-y-6"
              >
                <div className="flex items-center justify-between pb-3 border-b border-black/5">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    The Evliq Custom Operational Software Architecture
                  </div>
                  <span className="text-xs font-mono bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full font-bold">
                    Single Source of Truth · Real-Time Sync
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="p-5 bg-white rounded-xl border border-emerald-500/20 shadow-md space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1e1e1e]">
                      <Building className="w-4 h-4 text-emerald-600" />
                      Central Multi-Branch Inventory
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Every retail SKU, warehouse batch, or manufactured product tracked from creation to customer sale with automatic barcode logging.
                    </p>
                    <span className="text-[11px] text-emerald-700 font-semibold block">&check; 100% accurate stock count in 0ms</span>
                  </div>

                  <div className="p-5 bg-white rounded-xl border border-emerald-500/20 shadow-md space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1e1e1e]">
                      <Lock className="w-4 h-4 text-emerald-600" />
                      Automated Invoicing & Audit Trails
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      1-click PDF tax invoices, automated discount authorization rules, and permanent cryptographic activity timestamps.
                    </p>
                    <span className="text-[11px] text-emerald-700 font-semibold block">&check; Zero unaccounted discounts or theft</span>
                  </div>

                  <div className="p-5 bg-white rounded-xl border border-emerald-500/20 shadow-md space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1e1e1e]">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      Live Executive Profit Telemetry
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Directors see real-time gross margins, top salesperson metrics, and cash-flow projections on their phone 24 hours a day.
                    </p>
                    <span className="text-[11px] text-emerald-700 font-semibold block">&check; Instant clarity on profit & cash position</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 02: ROLE-BASED ACCESS CONTROL (RBAC) */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Lock className="w-4 h-4" />
            Security & Governance
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Role-Based Access Control: Protect What Matters
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Select a staff role below to see how our custom software restricts sensitive financial figures while giving operators the exact tools they need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setActiveRole('owner')}
            className={`p-3.5 rounded-xl border text-xs font-bold transition-all ${
              activeRole === 'owner'
                ? 'bg-emerald-500 text-white border-emerald-500 shadow'
                : 'bg-[#fbfbfd] text-zinc-700 border-black/5 hover:bg-white'
            }`}
          >
            Managing Director (Executive)
          </button>
          <button
            onClick={() => setActiveRole('manager')}
            className={`p-3.5 rounded-xl border text-xs font-bold transition-all ${
              activeRole === 'manager'
                ? 'bg-emerald-500 text-white border-emerald-500 shadow'
                : 'bg-[#fbfbfd] text-zinc-700 border-black/5 hover:bg-white'
            }`}
          >
            Branch Operations Manager
          </button>
          <button
            onClick={() => setActiveRole('cashier')}
            className={`p-3.5 rounded-xl border text-xs font-bold transition-all ${
              activeRole === 'cashier'
                ? 'bg-emerald-500 text-white border-emerald-500 shadow'
                : 'bg-[#fbfbfd] text-zinc-700 border-black/5 hover:bg-white'
            }`}
          >
            Counter Staff / Cashier
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-[#fbfbfd] border border-black/10">
          {activeRole === 'owner' && (
            <div className="space-y-3">
              <h5 className="text-sm font-bold text-[#1e1e1e]">Executive Clearance (Full Visibility)</h5>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Real-time Net Profit & Margins
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Bank Reconciliations & Ledger
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Staff Sales Comms & Quotas
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Multi-Branch Global Oversight
                </div>
              </div>
            </div>
          )}

          {activeRole === 'manager' && (
            <div className="space-y-3">
              <h5 className="text-sm font-bold text-[#1e1e1e]">Branch Clearance (Operations & Stock)</h5>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Branch Stock Transfer Requests
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Quotation & Discount Authorizations
                </div>
                <div className="p-3 bg-zinc-100 rounded-xl border border-black/5 text-zinc-400">
                  &times; Overall Company Net Profit Hidden
                </div>
                <div className="p-3 bg-zinc-100 rounded-xl border border-black/5 text-zinc-400">
                  &times; Master Bank Account Hidden
                </div>
              </div>
            </div>
          )}

          {activeRole === 'cashier' && (
            <div className="space-y-3">
              <h5 className="text-sm font-bold text-[#1e1e1e]">Counter Clearance (Point of Sale Only)</h5>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Scan Barcode & Issue Receipts
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-emerald-800 font-semibold">
                  &check; Check Item In-Stock Status
                </div>
                <div className="p-3 bg-zinc-100 rounded-xl border border-black/5 text-zinc-400">
                  &times; Wholesale Purchase Prices Hidden
                </div>
                <div className="p-3 bg-zinc-100 rounded-xl border border-black/5 text-zinc-400">
                  &times; Supplier Contact Details Hidden
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
