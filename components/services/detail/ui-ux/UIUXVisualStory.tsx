'use client'

import React, { useState } from 'react'
import { Palette, Check } from 'lucide-react'

type RadiusType = 'sm' | 'lg' | 'full'
type ThemeType = 'emerald' | 'dark' | 'slate'

export default function UIUXVisualStory() {
  const [activeRadius, setActiveRadius] = useState<RadiusType>('lg')
  const [activeTheme, setActiveTheme] = useState<ThemeType>('emerald')

  return (
    <div className="space-y-20 py-12">
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Palette className="w-4 h-4" />
            Design Tokens in Real Time
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Figma Tokens Mapped 1:1 to Production React & Tailwind
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Test the token controls below to observe how a change in our Figma token library propagates instantly into button ergonomics, border radii, and visual accents.
          </p>
        </div>

        {/* Interactive Token Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#fbfbfd] p-8 rounded-2xl border border-black/10">
          <div className="space-y-6">
            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-2">
                Border Radius Token (var(--radius))
              </label>
              <div className="flex gap-2">
                {[
                  { id: 'sm', label: '8px (Compact)' },
                  { id: 'lg', label: '20px (Apple Style)' },
                  { id: 'full', label: '9999px (Pill)' },
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setActiveRadius(r.id as any)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                      activeRadius === r.id ? 'bg-black text-white border-black shadow-sm' : 'bg-white text-zinc-600 border-black/10'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-2">
                Brand Accent Token (var(--accent))
              </label>
              <div className="flex gap-2">
                {[
                  { id: 'emerald', label: 'Evliq Emerald', bg: '#22c52e' },
                  { id: 'dark', label: 'Minimal Onyx', bg: '#1e1e1e' },
                  { id: 'slate', label: 'Deep Indigo', bg: '#4f46e5' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTheme(t.id as any)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border flex items-center gap-1.5 transition-all ${
                      activeTheme === t.id ? 'bg-black text-white border-black shadow-sm' : 'bg-white text-zinc-600 border-black/10'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: t.bg }} />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Rendered Component */}
          <div className="p-8 bg-white rounded-2xl border border-black/10 shadow-md flex flex-col items-center justify-center space-y-4">
            <span className="text-xs text-zinc-400 font-mono">Live Component State</span>
            <button
              style={{
                borderRadius: activeRadius === 'sm' ? '8px' : activeRadius === 'lg' ? '20px' : '9999px',
                backgroundColor: activeTheme === 'emerald' ? '#22c52e' : activeTheme === 'dark' ? '#1e1e1e' : '#4f46e5',
              }}
              className="px-8 py-3.5 text-white font-bold text-sm shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Interactive Button Token
            </button>
            <p className="text-[11px] font-mono text-zinc-400">
              CSS: var(--radius-{activeRadius}) · var(--accent-{activeTheme})
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
