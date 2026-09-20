'use client'

import React, { useState } from 'react'
import { Cloud, Globe } from 'lucide-react'

type CloudRegion = 'dubai' | 'london' | 'singapore' | 'frankfurt'

export default function CloudVisualStory() {
  const [selectedRegion, setSelectedRegion] = useState<CloudRegion>('singapore')

  const regions = {
    singapore: { name: 'Singapore (sin1)', latency: '14ms', routing: 'Direct Edge Anycast', uptime: '100%' },
    dubai: { name: 'Dubai / Middle East (dxb1)', latency: '28ms', routing: 'Cloudflare Tier 1', uptime: '99.99%' },
    london: { name: 'London / Europe (lhr1)', latency: '34ms', routing: 'AWS Global Accelerator', uptime: '100%' },
    frankfurt: { name: 'Frankfurt (fra1)', latency: '38ms', routing: 'Fastly Anycast', uptime: '99.99%' },
  }

  return (
    <div className="space-y-20 py-12">
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Cloud className="w-4 h-4" />
            Global Edge Topology
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Edge Anycast Routing: Sub-40ms Delivery Worldwide
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Select an edge point of presence below to inspect live routing performance, TLS acceleration, and multi-region failover.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {(Object.keys(regions) as (keyof typeof regions)[]).map((rKey) => {
            const isSelected = selectedRegion === rKey
            return (
              <button
                key={rKey}
                onClick={() => setSelectedRegion(rKey)}
                className={`p-4 rounded-xl text-left border transition-all ${
                  isSelected ? 'bg-emerald-500 text-white border-emerald-500 shadow-md scale-105' : 'bg-[#fbfbfd] border-black/5 hover:bg-white'
                }`}
              >
                <Globe className={`w-4 h-4 mb-2 ${isSelected ? 'text-white' : 'text-zinc-500'}`} />
                <h5 className="text-xs font-bold capitalize mb-1">{rKey}</h5>
                <p className={`text-[11px] font-mono ${isSelected ? 'text-emerald-100' : 'text-zinc-400'}`}>
                  {regions[rKey].latency}
                </p>
              </button>
            )
          })}
        </div>

        <div className="p-6 rounded-2xl bg-[#fbfbfd] border border-black/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-emerald-600 font-bold uppercase">Region Health Verified</span>
            <h4 className="text-lg font-bold text-[#1e1e1e]">{regions[selectedRegion].name}</h4>
            <p className="text-xs text-zinc-500">Routing: {regions[selectedRegion].routing}</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="text-xs text-zinc-400 font-mono">Edge Latency</span>
              <p className="text-2xl font-black text-emerald-600 font-mono">{regions[selectedRegion].latency}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-zinc-400 font-mono">30d SLA</span>
              <p className="text-2xl font-black text-[#1e1e1e] font-mono">{regions[selectedRegion].uptime}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
