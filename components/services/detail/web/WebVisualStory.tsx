'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Layout,
  Layers,
  Code2,
  Smartphone,
  Tablet,
  Monitor,
  Rocket,
  LineChart,
  Check,
  Server,
  Database,
  Globe,
  ShieldCheck,
  Zap,
  RefreshCw,
} from 'lucide-react'

type ArchNode = 'dns' | 'nextjs' | 'api' | 'db' | 'integrations'
type CodeMode = 'ui' | 'code'
type ViewportMode = 'desktop' | 'tablet' | 'mobile'

export default function WebVisualStory() {
  // Step 2: Wireframe vs Polished slider state (0 to 100%)
  const [wireframeScrub, setWireframeScrub] = useState<number>(50)

  // Step 3: Architecture selected node
  const [activeArchNode, setActiveArchNode] = useState<ArchNode>('nextjs')

  // Step 4: Code vs UI toggle
  const [codeMode, setCodeMode] = useState<CodeMode>('ui')

  // Step 5: Responsive viewport
  const [viewport, setViewport] = useState<ViewportMode>('desktop')

  return (
    <div className="space-y-24 py-12">
      {/* 01: DISCOVERY & SCOPE CRYSTALLIZATION */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Layout className="w-4 h-4" />
            Stage 01 — Discovery & Scope
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Turning Ideas and Requirements into a Structured Plan
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Most software projects fail when teams begin coding on vague assumptions. We take your business goals, user workflows, and technical requirements, turning them into an organized roadmap before writing code.
          </p>
        </div>

        {/* Visual Map: Raw Inputs -> Structured Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#fbfbfd] p-6 rounded-2xl border border-dashed border-zinc-300">
            <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Raw Client Inputs</div>
            <div className="space-y-2.5">
              <div className="p-3 bg-white rounded-xl border border-black/5 text-xs text-zinc-600 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                "We need instant B2B quotation approvals"
              </div>
              <div className="p-3 bg-white rounded-xl border border-black/5 text-xs text-zinc-600 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                "Must load fast for Dubai & US buyers"
              </div>
              <div className="p-3 bg-white rounded-xl border border-black/5 text-xs text-zinc-600 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                "Connect to our inventory database"
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md mb-2">
              &rarr;
            </div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Evliq Scope Analysis</span>
            <span className="text-[11px] text-zinc-400 text-center mt-1">Entity models, auth rules & performance budgets</span>
          </div>

          <div className="bg-[#f0fdf4] p-6 rounded-2xl border border-emerald-500/20">
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-3">Structured Product Blueprint</div>
            <div className="space-y-2.5">
              <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-xs text-zinc-800 shadow-sm flex items-center justify-between">
                <span className="font-semibold">Next.js 15 Server Actions</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono">&lt;60ms</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-xs text-zinc-800 shadow-sm flex items-center justify-between">
                <span className="font-semibold">PostgreSQL Relational ERD</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono">Normalized</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-emerald-500/20 text-xs text-zinc-800 shadow-sm flex items-center justify-between">
                <span className="font-semibold">RBAC Security Permission Layer</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono">SOC2 Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02: UX & PRODUCT DESIGN (WIREFRAME TO POLISH SLIDER) */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Layout className="w-4 h-4" />
            Stage 02 — UX Architecture & Design Fidelity
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Scrub Between Structural Wireframe and Final Polished Interface
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Drag the slider below to witness how low-fidelity user flow wireframes transform into production-grade interfaces designed for maximum conversion.
          </p>
        </div>

        {/* Interactive Scrubbable Frame */}
        <div className="relative w-full rounded-2xl overflow-hidden border border-black/15 bg-zinc-950 select-none shadow-2xl h-[420px]">
          {/* Top Browser Bar Mockup */}
          <div className="h-10 bg-zinc-900 border-b border-white/10 px-4 flex items-center justify-between z-30 relative">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
            </div>
            <div className="text-xs text-zinc-400 font-mono bg-zinc-800/80 px-4 py-1 rounded-full border border-white/5">
              https://app.evliqlabs.com/preview
            </div>
            <span className="text-[11px] text-zinc-400 font-semibold">
              {wireframeScrub < 50 ? 'Low-Fi Wireframe' : 'Production High-Fidelity UI'}
            </span>
          </div>

          {/* Underlayer: Polished Final UI */}
          <div className="absolute inset-x-0 bottom-0 top-10 bg-[#fbfbfd] p-6 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between border-b border-black/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm">
                  E
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1e1e1e]">Enterprise Product Studio</h4>
                  <p className="text-xs text-zinc-400">Production Dashboard · Live v2.4</p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-500/20 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Sync (18ms)
                </span>
                <button className="px-4 py-1.5 bg-[#1e1e1e] text-white text-xs font-semibold rounded-lg shadow">
                  Export PDF
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 my-auto">
              <div className="bg-white p-4 rounded-xl border border-black/5 shadow-sm">
                <span className="text-xs text-zinc-500">Gross Conversion</span>
                <p className="text-2xl font-black text-[#1e1e1e] mt-1">4.82%</p>
                <span className="text-xs text-emerald-600 font-semibold mt-1 inline-block">&uarr; +34% vs legacy</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-black/5 shadow-sm">
                <span className="text-xs text-zinc-500">Server Response</span>
                <p className="text-2xl font-black text-[#1e1e1e] mt-1">54ms</p>
                <span className="text-xs text-emerald-600 font-semibold mt-1 inline-block">&uarr; Edge cached</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-black/5 shadow-sm">
                <span className="text-xs text-zinc-500">Global Uptime</span>
                <p className="text-2xl font-black text-[#1e1e1e] mt-1">99.99%</p>
                <span className="text-xs text-emerald-600 font-semibold mt-1 inline-block">0 incidents in 30d</span>
              </div>
            </div>

            <div className="p-4 bg-white rounded-xl border border-black/5 shadow-sm flex items-center justify-between text-xs text-zinc-600">
              <span>Ready for client review</span>
              <span className="font-mono text-zinc-400">commit 08a5001 · clean build</span>
            </div>
          </div>

          {/* Overlayer: Wireframe (clipped by slider width) */}
          <div
            className="absolute inset-y-0 left-0 top-10 bg-zinc-900 border-r-2 border-emerald-500 p-6 flex flex-col justify-between overflow-hidden shadow-2xl transition-[width] duration-75"
            style={{ width: `${wireframeScrub}%` }}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl border-2 border-dashed border-zinc-600 flex items-center justify-center font-mono text-xs text-zinc-500">
                  LOGO
                </div>
                <div>
                  <div className="h-3 w-28 bg-zinc-700 rounded mb-1" />
                  <div className="h-2.5 w-16 bg-zinc-800 rounded" />
                </div>
              </div>
              <div className="h-7 w-20 border-2 border-dashed border-zinc-600 rounded-lg" />
            </div>

            <div className="grid grid-cols-3 gap-4 my-auto">
              <div className="border-2 border-dashed border-zinc-700 p-4 rounded-xl space-y-2">
                <div className="h-2.5 w-12 bg-zinc-800 rounded" />
                <div className="h-6 w-16 bg-zinc-700 rounded" />
              </div>
              <div className="border-2 border-dashed border-zinc-700 p-4 rounded-xl space-y-2">
                <div className="h-2.5 w-12 bg-zinc-800 rounded" />
                <div className="h-6 w-16 bg-zinc-700 rounded" />
              </div>
              <div className="border-2 border-dashed border-zinc-700 p-4 rounded-xl space-y-2">
                <div className="h-2.5 w-12 bg-zinc-800 rounded" />
                <div className="h-6 w-16 bg-zinc-700 rounded" />
              </div>
            </div>

            <div className="border-2 border-dashed border-zinc-700 p-3 rounded-xl flex items-center justify-between">
              <div className="h-2.5 w-32 bg-zinc-800 rounded" />
              <div className="h-2.5 w-16 bg-zinc-800 rounded" />
            </div>
          </div>

          {/* Draggable Divider Handle */}
          <div
            className="absolute top-10 bottom-0 pointer-events-none z-40 flex items-center justify-center"
            style={{ left: `calc(${wireframeScrub}% - 16px)` }}
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white shadow-lg flex items-center justify-center text-xs font-bold ring-4 ring-black/40">
              &harr;
            </div>
          </div>
        </div>

        {/* Range Input Slider Controller */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Wireframe Stage</span>
          <input
            type="range"
            min="0"
            max="100"
            value={wireframeScrub}
            onChange={(e) => setWireframeScrub(Number(e.target.value))}
            className="flex-grow accent-emerald-500 cursor-pointer h-2 bg-zinc-200 rounded-lg"
            aria-label="Wireframe to UI slider"
          />
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Production UI</span>
        </div>
      </section>

      {/* 03: ARCHITECTURE (INTERACTIVE NODES) */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Layers className="w-4 h-4" />
            Stage 03 — Full-Stack Architecture
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Interactive System Map: Click Any Node to Inspect Protocol & SLA
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            A resilient web application connects edge routing, typed servers, and databases with sub-second latency and zero points of failure.
          </p>
        </div>

        {/* Architectural Nodes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {[
            { id: 'dns', title: 'Global Edge DNS', icon: Globe, metric: '12ms Latency' },
            { id: 'nextjs', title: 'Next.js 15 App Layer', icon: Zap, metric: 'Edge SSR / RSC' },
            { id: 'api', title: 'Typed API Actions', icon: Server, metric: 'Zod Validated' },
            { id: 'db', title: 'PostgreSQL & Redis', icon: Database, metric: 'ACID Transactions' },
            { id: 'integrations', title: '3rd-Party APIs', icon: ShieldCheck, metric: 'Stripe & Auth0' },
          ].map((node) => {
            const Icon = node.icon
            const isSelected = activeArchNode === node.id
            return (
              <button
                key={node.id}
                onClick={() => setActiveArchNode(node.id as any)}
                className={`p-4 rounded-xl text-left border transition-all duration-200 ${
                  isSelected
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-md scale-105'
                    : 'bg-[#fbfbfd] text-zinc-700 border-black/10 hover:border-emerald-500/50 hover:bg-white'
                }`}
              >
                <Icon className={`w-5 h-5 mb-2.5 ${isSelected ? 'text-white' : 'text-zinc-500'}`} />
                <h4 className="text-xs font-bold mb-1 leading-tight">{node.title}</h4>
                <p className={`text-[10px] font-mono ${isSelected ? 'text-emerald-100' : 'text-zinc-400'}`}>
                  {node.metric}
                </p>
              </button>
            )
          })}
        </div>

        {/* Selected Node Details Box */}
        <div className="p-6 rounded-2xl bg-[#fbfbfd] border border-black/10">
          <AnimatePresence mode="wait">
            {activeArchNode === 'dns' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <h4 className="text-sm font-bold text-[#1e1e1e] mb-1">Cloudflare & Edge DNS Propagation</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mb-3">
                  Requests route through nearest edge points of presence (PoP) across 300+ global cities, blocking DDoS attacks and terminating TLS 1.3 in &lt;15ms.
                </p>
                <div className="flex gap-4 text-xs font-mono text-zinc-500">
                  <span>Protocol: HTTP/3 + QUIC</span>
                  <span>·</span>
                  <span>SSL: 256-bit Automated Cert</span>
                </div>
              </motion.div>
            )}

            {activeArchNode === 'nextjs' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <h4 className="text-sm font-bold text-[#1e1e1e] mb-1">Next.js 15 Server-Side Rendering & Streaming</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mb-3">
                  HTML is streamed immediately to the browser with React Server Components (RSC), drastically reducing initial JavaScript bundle size and boosting SEO rank.
                </p>
                <div className="flex gap-4 text-xs font-mono text-zinc-500">
                  <span>Bundle Size: &lt;85kB First Load</span>
                  <span>·</span>
                  <span>Hydration: Instant zero-layout shift</span>
                </div>
              </motion.div>
            )}

            {activeArchNode === 'api' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <h4 className="text-sm font-bold text-[#1e1e1e] mb-1">End-to-End Typed Server Actions & Input Sanitization</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mb-3">
                  TypeScript interfaces share types directly between frontend forms and backend handlers. Inputs are strictly verified with Zod schemas to eliminate injection vulnerabilities.
                </p>
                <div className="flex gap-4 text-xs font-mono text-zinc-500">
                  <span>Security: CSRF + Rate-Limiting</span>
                  <span>·</span>
                  <span>Validation: Zod Strict Schemas</span>
                </div>
              </motion.div>
            )}

            {activeArchNode === 'db' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <h4 className="text-sm font-bold text-[#1e1e1e] mb-1">PostgreSQL & In-Memory Redis Cache</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mb-3">
                  ACID-compliant relational database with connection pooling via PgBouncer. Frequent queries are cached in Redis with sub-5ms retrieval times.
                </p>
                <div className="flex gap-4 text-xs font-mono text-zinc-500">
                  <span>Cache Hit Rate: ~94%</span>
                  <span>·</span>
                  <span>Backups: Automated Point-in-Time</span>
                </div>
              </motion.div>
            )}

            {activeArchNode === 'integrations' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <h4 className="text-sm font-bold text-[#1e1e1e] mb-1">3rd-Party Payment & Transactional Services</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mb-3">
                  Stripe for tokenized 3D-secure payments, Resend for high-deliverability transactional emails, and Sentry for real-time exception alerts.
                </p>
                <div className="flex gap-4 text-xs font-mono text-zinc-500">
                  <span>Webhooks: Idempotent Event Handlers</span>
                  <span>·</span>
                  <span>Compliance: PCI-DSS Compliant</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 04: DEVELOPMENT (CODE TO UI DEMONSTRATION) */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
              <Code2 className="w-4 h-4" />
              Stage 04 — Code to Working Product
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-2">
              Clean Engineering Behind Every Screen
            </h3>
            <p className="text-sm text-zinc-600">
              Toggle between the typed TypeScript code and the live rendered interface.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-zinc-100 border border-black/5 self-start">
            <button
              onClick={() => setCodeMode('ui')}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                codeMode === 'ui' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              Rendered UI Preview
            </button>
            <button
              onClick={() => setCodeMode('code')}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                codeMode === 'code' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              TypeScript Source Code
            </button>
          </div>
        </div>

        {codeMode === 'ui' ? (
          <div className="p-8 rounded-2xl bg-[#fbfbfd] border border-black/10 shadow-inner flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-sm">
              <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">Optimistic Cart Component</span>
              <h4 className="text-xl font-bold text-[#1e1e1e]">1-Click Checkout Drawer</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Updates UI in 0ms before the network request finishes, guaranteeing a smooth and delightful shopping experience.
              </p>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-black/10 shadow-md w-full max-w-sm space-y-4">
              <div className="flex items-center justify-between text-xs pb-3 border-b border-black/5 font-semibold text-zinc-700">
                <span>Subtotal (2 items)</span>
                <span className="font-mono text-emerald-600 font-bold">$280.00 USD</span>
              </div>
              <button className="w-full py-3 bg-[#1e1e1e] text-white text-xs font-bold rounded-xl shadow-md hover:bg-black transition-colors flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                Pay with Apple Pay
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-zinc-950 text-zinc-200 font-mono text-xs overflow-x-auto border border-zinc-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4 text-zinc-400">
              <span>components/cart/OptimisticCheckout.tsx</span>
              <span className="text-emerald-400 font-semibold">Strictly Typed TypeScript</span>
            </div>
            <pre className="leading-relaxed">
              {`export async function handleCheckout(cartId: string, items: CartItem[]) {
  "use server";
  
  // 1. Zod input validation & security verification
  const validated = CartSchema.parse({ cartId, items });
  
  // 2. Atomic reservation on PostgreSQL database
  const order = await db.$transaction(async (tx) => {
    await verifyStockAvailability(tx, validated.items);
    return tx.orders.create({ data: { cartId, total: calculateSubtotal(items) } });
  });

  // 3. Dispatch Stripe 3D-Secure token
  return { success: true, clientSecret: order.paymentSecret };
}`}
            </pre>
          </div>
        )}
      </section>

      {/* 05: TESTING (RESPONSIVE VIEWPORT MATRIX) */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
              <Smartphone className="w-4 h-4" />
              Stage 05 — Cross-Device QA
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-2">
              Responsive Testing Across Every Screen Dimension
            </h3>
            <p className="text-sm text-zinc-600">
              Select a device viewport to test layout adaptation.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-zinc-100 border border-black/5 self-start">
            <button
              onClick={() => setViewport('desktop')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors ${
                viewport === 'desktop' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" /> Desktop (1440px)
            </button>
            <button
              onClick={() => setViewport('tablet')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors ${
                viewport === 'tablet' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" /> Tablet (768px)
            </button>
            <button
              onClick={() => setViewport('mobile')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors ${
                viewport === 'mobile' ? 'bg-white text-[#1e1e1e] shadow-sm' : 'text-zinc-500 hover:text-[#1e1e1e]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" /> Mobile (375px)
            </button>
          </div>
        </div>

        <div className="bg-[#f0f0f4] p-8 rounded-2xl flex items-center justify-center overflow-x-auto min-h-[360px]">
          <motion.div
            layout
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`bg-white rounded-2xl border border-black/15 shadow-2xl p-6 transition-all ${
              viewport === 'desktop' ? 'w-full max-w-2xl' : viewport === 'tablet' ? 'w-[440px]' : 'w-[280px]'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-black/5 mb-4">
              <div className="h-3 w-16 bg-black rounded" />
              <div className="h-3 w-10 bg-zinc-200 rounded" />
            </div>

            <div className={`grid gap-3 ${viewport === 'desktop' ? 'grid-cols-3' : viewport === 'tablet' ? 'grid-cols-2' : 'grid-cols-1'}`}>
              <div className="p-3 bg-[#fbfbfd] rounded-xl border border-black/5 text-xs">
                <span className="font-bold text-[#1e1e1e]">Item Card 1</span>
                <p className="text-[11px] text-zinc-400 mt-1">Adaptive fluid typography</p>
              </div>
              <div className="p-3 bg-[#fbfbfd] rounded-xl border border-black/5 text-xs">
                <span className="font-bold text-[#1e1e1e]">Item Card 2</span>
                <p className="text-[11px] text-zinc-400 mt-1">Touch target &ge; 44px</p>
              </div>
              <div className="p-3 bg-[#fbfbfd] rounded-xl border border-black/5 text-xs">
                <span className="font-bold text-[#1e1e1e]">Item Card 3</span>
                <p className="text-[11px] text-zinc-400 mt-1">Sub-second layout shift (0 CLS)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 06 & 07: DEPLOYMENT & CONTINUOUS IMPROVEMENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-white rounded-apple-2xl p-8 border border-black/10 shadow-lg">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Rocket className="w-4 h-4" />
            Stage 06 — Zero-Downtime Launch
          </div>
          <h3 className="text-xl font-extrabold text-[#1e1e1e] mb-3">Instant Preview to Global Edge</h3>
          <p className="text-xs text-zinc-600 leading-relaxed mb-6">
            Every git commit triggers automated testing, staging URL generation, and atomic global cutovers with zero user downtime.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl text-xs font-mono text-zinc-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              1. git push origin main &rarr; Automated unit & lint tests
            </div>
            <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl text-xs font-mono text-zinc-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              2. Isolated staging URL generated for team review
            </div>
            <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl text-xs font-mono text-zinc-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              3. Atomic edge propagation across global PoP nodes
            </div>
          </div>
        </section>

        <section className="bg-white rounded-apple-2xl p-8 border border-black/10 shadow-lg">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <LineChart className="w-4 h-4" />
            Stage 07 — Continuous Evolution
          </div>
          <h3 className="text-xl font-extrabold text-[#1e1e1e] mb-3">Observability & Telemetry Post-Launch</h3>
          <p className="text-xs text-zinc-600 leading-relaxed mb-6">
            We actively monitor Sentry error tracking, real-world user interaction heatmaps, and Core Web Vitals to ship iterative feature enhancements.
          </p>
          <div className="p-4 bg-emerald-50/70 border border-emerald-500/20 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-emerald-900">Active Retainer & SLA</p>
              <p className="text-[11px] text-emerald-700">Continuous speed, security & quarterly feature sprints</p>
            </div>
            <RefreshCw className="w-5 h-5 text-emerald-600" />
          </div>
        </section>
      </div>
    </div>
  )
}
