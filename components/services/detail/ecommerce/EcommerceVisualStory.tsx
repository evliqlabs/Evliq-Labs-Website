'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  CreditCard,
  Building2,
  PackageCheck,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'

export default function EcommerceVisualStory() {
  const [activeStage, setActiveStage] = useState<number>(0)

  const stages = [
    {
      id: 0,
      title: '01. Instant Edge Catalog',
      actor: 'Global Customer',
      icon: ShoppingBag,
      sub: 'Sub-second faceted product search & instant variant selection',
      details: 'Product catalog is cached across global edge nodes. Filtering across 5,000+ SKUs takes <40ms with zero page reload stutter.',
      metrics: '42ms Search Latency · 0 Layout Shift',
    },
    {
      id: 1,
      title: '02. 1-Click Frictionless Checkout',
      actor: 'Checkout Drawer',
      icon: CreditCard,
      sub: 'Biometric Apple Pay / Google Pay with dynamic address autocomplete',
      details: 'Shopper clicks Buy Now. Shipping address autofills, tax is calculated dynamically, and payment executes via biometric token.',
      metrics: '35% Drop-off Reduction · Zero Manual Fields',
    },
    {
      id: 2,
      title: '03. Stripe 3DS & Currency Settlement',
      actor: 'Payment Gateway',
      icon: ShieldCheck,
      sub: 'Encrypted tokenization with instant multi-currency settlement',
      details: 'Funds are securely verified via 3D-Secure protocols, converted to local currency, and deposited into the company merchant ledger.',
      metrics: 'PCI-DSS Level 1 · 0.4s Verification',
    },
    {
      id: 3,
      title: '04. Multi-Branch Inventory Ledger',
      actor: 'Warehouse System',
      icon: Building2,
      sub: 'Atomic database deduction across online store and physical shops',
      details: 'Atomic transaction locks instantly deduct stock from the central ledger, preventing accidental double-selling in physical retail branches.',
      metrics: 'Real-Time Sync · Zero Overselling Guarantee',
    },
    {
      id: 4,
      title: '05. Automated Dispatch & WhatsApp Alert',
      actor: 'Customer Hand-off',
      icon: PackageCheck,
      sub: 'Packing slip generated, courier assigned, and WhatsApp tracking link dispatched',
      details: 'Warehouse printer spits out shipping label, courier API assigns tracking ID, and customer receives interactive delivery tracker on WhatsApp.',
      metrics: '0 Manual Emails · Automated Courier API',
    },
  ]

  return (
    <div className="space-y-20 py-12">
      {/* 01: THE INTERACTIVE COMMERCE JOURNEY */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <ShoppingBag className="w-4 h-4" />
            Interactive Order Lifecycle Simulation
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Follow an Order as It Moves Seamlessly Through the Ecosystem
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Click through the 5 chronological stages below to see how customer storefront, payment gateway, multi-branch inventory, and dispatch communicate in real time.
          </p>
        </div>

        {/* Timeline Stepper Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {stages.map((stg) => {
            const Icon = stg.icon
            const isSelected = activeStage === stg.id
            return (
              <button
                key={stg.id}
                onClick={() => setActiveStage(stg.id)}
                className={`p-4 rounded-xl text-left border transition-all duration-200 ${
                  isSelected
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg scale-105'
                    : 'bg-[#fbfbfd] text-zinc-700 border-black/10 hover:border-emerald-500/40 hover:bg-white'
                }`}
              >
                <Icon className={`w-5 h-5 mb-2 ${isSelected ? 'text-white' : 'text-zinc-500'}`} />
                <h4 className="text-xs font-bold mb-1 leading-tight">{stg.title}</h4>
                <p className={`text-[10px] font-semibold ${isSelected ? 'text-emerald-100' : 'text-zinc-400'}`}>
                  {stg.actor}
                </p>
              </button>
            )
          })}
        </div>

        {/* Interactive Lifecycle Visualizer Box */}
        <div className="p-8 rounded-2xl bg-[#fbfbfd] border border-black/10 shadow-inner">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wider">
                  Active Lifecycle Event
                </span>
                <h4 className="text-2xl font-black text-[#1e1e1e] tracking-tight">{stages[activeStage].title}</h4>
                <p className="text-sm font-semibold text-zinc-800">{stages[activeStage].sub}</p>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{stages[activeStage].details}</p>
                <div className="pt-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {stages[activeStage].metrics}
                  </span>
                </div>
              </div>

              {/* Dynamic State Card */}
              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-black/10 shadow-md">
                <div className="flex items-center justify-between border-b border-black/5 pb-3 mb-4 text-xs font-mono text-zinc-400">
                  <span>SYSTEM_EVENT</span>
                  <span className="text-emerald-500 font-bold">SUCCESS 200</span>
                </div>
                {activeStage === 0 && (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-zinc-50 border border-black/5 font-semibold">
                      Product: Midnight Wool Coat #894
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-50 border border-black/5 text-zinc-600">
                      Edge Cache Hit: Colombo (CMB) PoP in 18ms
                    </div>
                  </div>
                )}
                {activeStage === 1 && (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 font-semibold flex items-center justify-between">
                      <span>Apple Pay Authorized</span>
                      <span>$240.00</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-50 text-zinc-600">
                      Address: 42 Palm Grove, Colombo 03
                    </div>
                  </div>
                )}
                {activeStage === 2 && (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-zinc-50 border border-black/5 text-zinc-700">
                      Stripe Intent: pi_3P8q09xL2
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 font-semibold">
                      Risk Level: Normal (Fraud Score 02)
                    </div>
                  </div>
                )}
                {activeStage === 3 && (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-zinc-50 border border-black/5 text-zinc-700 flex justify-between">
                      <span>Flagship Retail (Store 1)</span>
                      <span className="font-bold">Stock: 4 &rarr; 3</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-50 border border-black/5 text-zinc-700 flex justify-between">
                      <span>Online Storefront (Web)</span>
                      <span className="font-bold">Stock: 4 &rarr; 3</span>
                    </div>
                  </div>
                )}
                {activeStage === 4 && (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 font-semibold">
                      WhatsApp Dispatch: Delivered to customer phone
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-50 border border-black/5 text-zinc-700">
                      Tracking: DHL Express #90482901
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 02: CHECKOUT VELOCITY VS CONVERSION IMPACT */}
      <section className="bg-zinc-950 text-white rounded-apple-2xl p-8 md:p-12 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              Performance Architecture
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Every 100ms of Latency Destroys 7% of Your Store's Sales
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Standard Shopify or WooCommerce templates suffer from 30+ unoptimized scripts, slow TTFB, and multi-step checkouts. Evliq stores load instantly, execute in 1-click, and maximize retained revenue.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-2xl bg-zinc-900 border border-emerald-500/30">
              <div className="flex justify-between items-center mb-2 text-xs">
                <span className="font-bold text-emerald-400">Evliq Custom Edge Storefront</span>
                <span className="font-mono text-emerald-400 font-bold">480ms Checkout</span>
              </div>
              <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[25%]" />
              </div>
              <span className="text-[11px] text-zinc-400 mt-2 block">
                Average Conversion: <strong className="text-white">4.8%</strong>
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 opacity-60">
              <div className="flex justify-between items-center mb-2 text-xs">
                <span className="font-bold text-zinc-400">Standard Bloated Theme Store</span>
                <span className="font-mono text-red-400 font-bold">3,800ms Checkout</span>
              </div>
              <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500/80 rounded-full w-[85%]" />
              </div>
              <span className="text-[11px] text-zinc-400 mt-2 block">
                Average Conversion: <strong className="text-white">1.9%</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
