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
      title: '01. Instant Catalog & Filters',
      actor: 'Shopper on Mobile',
      icon: ShoppingBag,
      sub: 'Zero waiting, instant category filtering on phone',
      details:
        'Customers on mobile tap through categories, filter sizes, and view color swatches with sub-second page transitions. No sluggish reload spinners.',
      metrics: 'KitCulture & Gem Town architecture',
    },
    {
      id: 1,
      title: '02. 1-Click Mobile Checkout',
      actor: 'Checkout Drawer',
      icon: CreditCard,
      sub: 'Apple Pay & Google Pay without typing addresses manually',
      details:
        'Shoppers click Buy Now. Shipping address autofills, local currency is calculated, and payment completes via biometric FaceID.',
      metrics: 'Frictionless Mobile Checkout',
    },
    {
      id: 2,
      title: '03. Direct Bank Settlement',
      actor: 'Payment Gateway',
      icon: ShieldCheck,
      sub: 'Funds settle directly into your merchant bank account',
      details:
        'Secure 3D-Secure 2.0 verification with automated fraud screening. Payouts route directly into your local or international merchant account.',
      metrics: 'Direct Merchant Deposit',
    },
    {
      id: 3,
      title: '04. Real-Time Stock Sync',
      actor: 'Physical Store & Web',
      icon: Building2,
      sub: 'Stock updates instantly across physical shop counter and website',
      details:
        'Database transaction locks prevent accidental double-selling. When the last item is purchased at your shop POS or online, inventory deducts everywhere.',
      metrics: 'Zero Overselling Guarantee',
    },
    {
      id: 4,
      title: '05. Automated Dispatch & WhatsApp',
      actor: 'Customer Hand-off',
      icon: PackageCheck,
      sub: 'Packing slip prints, courier assigned, WhatsApp alert sent',
      details:
        'Warehouse printer prints the packing slip, courier tracking is assigned, and the customer gets an automatic WhatsApp confirmation with tracking link.',
      metrics: 'Zero Manual Emails Needed',
    },
  ]

  return (
    <div className="space-y-20 py-12">
      {/* 01: THE INTERACTIVE COMMERCE JOURNEY */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-sm">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <ShoppingBag className="w-4 h-4" />
            End-to-End Retail Flow
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            How an Order Moves from Customer Tap to Warehouse Dispatch
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Click through the 5 chronological stages to see how storefront, payment gateway, multi-branch inventory, and dispatch stay synchronized in real time.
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
                    ? 'bg-[#1e1e1e] text-white border-[#1e1e1e] shadow-md scale-[1.02]'
                    : 'bg-[#fbfbfd] text-zinc-700 border-black/10 hover:border-black/20 hover:bg-white'
                }`}
              >
                <Icon className={`w-5 h-5 mb-2 ${isSelected ? 'text-emerald-400' : 'text-zinc-500'}`} />
                <h4 className="text-xs font-bold mb-1 leading-tight">{stg.title}</h4>
                <p className={`text-[10px] font-semibold ${isSelected ? 'text-zinc-300' : 'text-zinc-400'}`}>
                  {stg.actor}
                </p>
              </button>
            )
          })}
        </div>

        {/* Interactive Lifecycle Visualizer Box */}
        <div className="p-8 rounded-2xl bg-[#fbfbfd] border border-black/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                  Stage Overview
                </span>
                <h4 className="text-2xl font-bold text-[#1e1e1e] tracking-tight">{stages[activeStage].title}</h4>
                <p className="text-sm font-semibold text-zinc-800">{stages[activeStage].sub}</p>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{stages[activeStage].details}</p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {stages[activeStage].metrics}
                  </span>
                </div>
              </div>

              {/* Real Operational Visual Card */}
              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-black/10 shadow-sm">
                <div className="flex items-center justify-between border-b border-black/5 pb-3 mb-4 text-xs text-zinc-500">
                  <span className="font-semibold text-[#1e1e1e]">Live Storefront State</span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Verified
                  </span>
                </div>

                {activeStage === 0 && (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-zinc-50 border border-black/5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-[#1e1e1e]">KitCulture Official Match Jersey</p>
                        <p className="text-zinc-500">Home Kit / Size L</p>
                      </div>
                      <span className="font-bold text-[#1e1e1e]">LKR 6,500</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-medium">
                      Sub-second catalog loading & instant size variant selection
                    </div>
                  </div>
                )}

                {activeStage === 1 && (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-zinc-50 border border-black/5 space-y-1.5">
                      <div className="flex justify-between font-bold text-[#1e1e1e]">
                        <span>Apple Pay Authorization</span>
                        <span>LKR 6,500</span>
                      </div>
                      <p className="text-[11px] text-zinc-500">Shipping: 42 Galle Road, Colombo 03</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-medium">
                      Biometric FaceID completed in 1 click
                    </div>
                  </div>
                )}

                {activeStage === 2 && (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-zinc-50 border border-black/5 space-y-1">
                      <p className="font-bold text-[#1e1e1e]">Payment Settled</p>
                      <p className="text-zinc-500">Funds routed directly to Commercial Bank / HSBC merchant account</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-medium">
                      3D-Secure 2.0 verified · Zero intermediary holding
                    </div>
                  </div>
                )}

                {activeStage === 3 && (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-zinc-50 border border-black/5 space-y-2">
                      <div className="flex justify-between items-center text-zinc-700">
                        <span className="font-medium">Flagship Store (Havelock Town)</span>
                        <span className="font-bold text-[#1e1e1e]">Stock: 4 &rarr; 3</span>
                      </div>
                      <div className="flex justify-between items-center text-zinc-700">
                        <span className="font-medium">Online Web Inventory</span>
                        <span className="font-bold text-[#1e1e1e]">Stock: 4 &rarr; 3</span>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-medium">
                      Atomic sync: Item cannot be accidentally sold twice
                    </div>
                  </div>
                )}

                {activeStage === 4 && (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200 space-y-1">
                      <p className="font-bold">WhatsApp Alert Dispatched</p>
                      <p className="text-[11px] leading-relaxed text-emerald-800">
                        &ldquo;Hi Shanuka! Your KitCulture order #KC-894 is packed and on its way with PromptX Courier. Track here: bit.ly/kc-894&rdquo;
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-50 border border-black/5 text-zinc-600 text-[11px]">
                      Warehouse printed packing slip #KC-894 in 1 click
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 02: CHECKOUT VELOCITY VS CONVERSION IMPACT */}
      <section className="bg-[#1e1e1e] text-white rounded-apple-2xl p-8 md:p-12 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
              Speed & Conversion
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Slow Loading Times Cost You Real Revenue
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Standard WordPress/WooCommerce templates are loaded with 20+ plugins and slow checkout forms. Evliq builds streamlined stores where customers browse without waiting and checkout in seconds.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-xl bg-zinc-900 border border-emerald-500/30">
              <div className="flex justify-between items-center mb-2 text-xs">
                <span className="font-bold text-emerald-400">Evliq Custom Storefront</span>
                <span className="font-mono text-emerald-400 font-bold">&lt;0.8s Checkout</span>
              </div>
              <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[25%]" />
              </div>
              <span className="text-[11px] text-zinc-400 mt-2 block">
                Average Conversion: <strong className="text-white">4.8%</strong>
              </span>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 opacity-60">
              <div className="flex justify-between items-center mb-2 text-xs">
                <span className="font-bold text-zinc-400">Plugin-Heavy Template Store</span>
                <span className="font-mono text-red-400 font-bold">4.2s Checkout</span>
              </div>
              <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500/80 rounded-full w-[85%]" />
              </div>
              <span className="text-[11px] text-zinc-400 mt-2 block">
                Average Conversion: <strong className="text-white">1.8%</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
