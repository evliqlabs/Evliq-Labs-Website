'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Smartphone,
  Fingerprint,
  Bell,
  WifiOff,
  Camera,
  Layers,
  CheckCircle2,
} from 'lucide-react'

type MobileFeature = 'biometrics' | 'push' | 'offline' | 'camera'

export default function MobileVisualStory() {
  const [activeFeature, setActiveFeature] = useState<MobileFeature>('biometrics')
  const [activeLayer, setActiveLayer] = useState<number>(0)

  return (
    <div className="space-y-20 py-12">
      {/* 01: MOBILE ARCHITECTURE & CAPABILITY DEMONSTRATION */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Smartphone className="w-4 h-4" />
            Interactive Hardware & UX Simulation
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Click Device Capabilities to Preview Mobile Interaction in Real Time
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            We don't build sluggish web wrappers. We engineer true 60 FPS mobile apps with direct access to native phone hardware, biometrics, and local storage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Capability Switcher */}
          <div className="lg:col-span-6 space-y-3">
            {[
              {
                id: 'biometrics',
                title: 'Instant FaceID & Biometrics',
                icon: Fingerprint,
                desc: 'Hardware Secure Enclave integration. Users sign in instantly with biometrics in <200ms with zero password fatigue.',
                benefit: 'Eliminates login drop-off and secures high-value transactions.',
              },
              {
                id: 'push',
                title: 'Targeted Rich Push Notifications',
                icon: Bell,
                desc: 'Segmented notifications through Apple APNs and Google FCM with deep-linking directly into cart or order tracking.',
                benefit: 'Re-engages inactive users with a 3x higher open rate than email.',
              },
              {
                id: 'offline',
                title: 'Offline-First SQLite Architecture',
                icon: WifiOff,
                desc: 'Complete local data persistence. Orders, catalogs, and customer records remain accessible without active cellular coverage.',
                benefit: 'Sales reps and warehouse staff can work anywhere with background sync.',
              },
              {
                id: 'camera',
                title: 'Camera & QR / Barcode Scanner',
                icon: Camera,
                desc: 'High-speed hardware camera viewfinder with instant barcode extraction, gem certification verification, and receipt uploads.',
                benefit: 'Cuts inventory processing time by 80% compared to typing.',
              },
            ].map((feat) => {
              const Icon = feat.icon
              const isSelected = activeFeature === feat.id
              return (
                <button
                  key={feat.id}
                  onClick={() => setActiveFeature(feat.id as any)}
                  className={`w-full p-5 rounded-2xl text-left border transition-all duration-200 ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-500 shadow-md ring-1 ring-emerald-500/20'
                      : 'bg-[#fbfbfd] border-black/5 hover:border-black/15 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-emerald-500 text-white' : 'bg-zinc-200 text-zinc-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-[#1e1e1e]">{feat.title}</h4>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed mb-2">{feat.desc}</p>
                  <p className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {feat.benefit}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Right: Simulated Physical Smartphone Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-[300px] h-[580px] bg-black rounded-[48px] p-3.5 shadow-2xl ring-1 ring-white/20 relative select-none">
              {/* Phone Speaker & Dynamic Island */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-900 rounded-full z-30 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-950 inline-block mr-2" />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-900/60 inline-block" />
              </div>

              {/* Phone Screen Display */}
              <div className="w-full h-full bg-[#fbfbfd] rounded-[38px] overflow-hidden flex flex-col justify-between pt-12 pb-6 px-4 relative">
                <AnimatePresence mode="wait">
                  {activeFeature === 'biometrics' && (
                    <motion.div
                      key="bio"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="my-auto text-center space-y-4"
                    >
                      <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto shadow-inner">
                        <Fingerprint className="w-10 h-10 animate-pulse" />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-[#1e1e1e]">FaceID Verified</h5>
                        <p className="text-xs text-zinc-500 mt-1">Authenticated securely via iOS Keychain</p>
                      </div>
                      <div className="px-4 py-2 bg-emerald-500 text-white text-xs font-bold rounded-full shadow">
                        Access Granted · 0.18s
                      </div>
                    </motion.div>
                  )}

                  {activeFeature === 'push' && (
                    <motion.div
                      key="push"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4 pt-4"
                    >
                      <div className="p-4 bg-white rounded-2xl border border-black/10 shadow-lg space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-zinc-400">
                          <span className="font-bold text-[#1e1e1e] flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Evliq Labs
                          </span>
                          <span>now</span>
                        </div>
                        <h6 className="text-xs font-bold text-[#1e1e1e]">Flash VIP Access Open</h6>
                        <p className="text-[11px] text-zinc-600">
                          Your reserved sapphire lot #42 is now ready for inspection.
                        </p>
                      </div>
                      <div className="text-center text-xs text-zinc-400 pt-8">
                        Deep-links directly into the exact product screen with zero splash lag.
                      </div>
                    </motion.div>
                  )}

                  {activeFeature === 'offline' && (
                    <motion.div
                      key="off"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="my-auto text-center space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-500/20 text-amber-600 flex items-center justify-center mx-auto">
                        <WifiOff className="w-8 h-8" />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-[#1e1e1e]">Offline Mode Active</h5>
                        <p className="text-xs text-zinc-500 mt-1">42 transactions stored locally in SQLite</p>
                      </div>
                      <div className="p-3 bg-white rounded-xl border border-black/5 text-xs text-zinc-700 shadow-sm">
                        Auto-sync queued for connection restore
                      </div>
                    </motion.div>
                  )}

                  {activeFeature === 'camera' && (
                    <motion.div
                      key="cam"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="my-auto text-center space-y-4"
                    >
                      <div className="w-44 h-44 rounded-2xl border-2 border-dashed border-emerald-500 bg-zinc-900/10 flex items-center justify-center mx-auto relative overflow-hidden">
                        <div className="w-full h-0.5 bg-emerald-500 absolute animate-bounce" />
                        <Camera className="w-8 h-8 text-emerald-600 opacity-60" />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-[#1e1e1e]">Barcode Scanner Active</h5>
                        <p className="text-xs text-zinc-500">60 FPS real-time barcode extraction</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Home Indicator */}
                <div className="w-28 h-1 bg-black/40 rounded-full mx-auto mt-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02: 3-LAYER EXPLODED ARCHITECTURE */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Layers className="w-4 h-4" />
            3-Layer Mobile Architecture
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            How React Native & Flutter Achieve Genuine Native Velocity
          </h3>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Click any of the architectural layers to understand how the user interface, local offline cache, and encrypted network synchronization communicate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              layer: 'Layer 01',
              title: 'Native UI Thread',
              subtitle: '60 FPS Gesture Engine',
              desc: 'Direct interaction with iOS CoreAnimation and Android RenderThread. No JavaScript bridge lag.',
              tech: 'Skia Graphics / Reanimated 3',
            },
            {
              layer: 'Layer 02',
              title: 'Offline Database',
              subtitle: 'Encrypted SQLite Persistence',
              desc: 'High-speed local queries executed directly on phone flash storage with zero network overhead.',
              tech: 'WatermelonDB / SQLite',
            },
            {
              layer: 'Layer 03',
              title: 'Sync Engine',
              subtitle: 'Background Cloud Worker',
              desc: 'Conflict-free replicated data types (CRDT) ensuring seamless sync when switching between Wi-Fi and 5G.',
              tech: 'Encrypted REST / WebSockets',
            },
          ].map((item, idx) => (
            <div
              key={item.layer}
              onClick={() => setActiveLayer(idx)}
              className={`p-6 rounded-2xl border cursor-pointer transition-all duration-200 ${
                activeLayer === idx
                  ? 'bg-emerald-50 border-emerald-500 shadow-md scale-105'
                  : 'bg-[#fbfbfd] border-black/5 hover:border-black/20 hover:bg-white'
              }`}
            >
              <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">{item.layer}</span>
              <h4 className="text-lg font-bold text-[#1e1e1e] mt-1 mb-1">{item.title}</h4>
              <p className="text-xs font-semibold text-zinc-500 mb-3">{item.subtitle}</p>
              <p className="text-xs text-zinc-600 leading-relaxed mb-4">{item.desc}</p>
              <span className="text-[10px] px-2.5 py-1 rounded-md bg-white border border-black/10 font-mono text-zinc-700">
                {item.tech}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 03: APP STORE RELEASE & OTA PIPELINE */}
      <section className="bg-zinc-950 text-white rounded-apple-2xl p-8 md:p-12 shadow-2xl">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">End-to-End Distribution</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-2 mb-3">
            App Store Compliance & Instant Over-The-Air (OTA) Updates
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            We manage your entire release lifecycle so you avoid costly store rejections and can ship instant patches directly to active devices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="text-xs text-zinc-500 font-mono">STEP 01</span>
            <h5 className="text-sm font-bold text-white mt-1 mb-2">Cryptographic Signing</h5>
            <p className="text-xs text-zinc-400">Automated Fastlane certificates and provisioning for iOS & Android.</p>
          </div>
          <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="text-xs text-zinc-500 font-mono">STEP 02</span>
            <h5 className="text-sm font-bold text-white mt-1 mb-2">TestFlight Beta</h5>
            <p className="text-xs text-zinc-400">Internal stakeholder review on real devices before public rollout.</p>
          </div>
          <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="text-xs text-zinc-500 font-mono">STEP 03</span>
            <h5 className="text-sm font-bold text-white mt-1 mb-2">Store Compliance</h5>
            <p className="text-xs text-zinc-400">100% adherence to Apple Human Interface Guidelines and privacy labels.</p>
          </div>
          <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="text-xs text-zinc-500 font-mono">STEP 04</span>
            <h5 className="text-sm font-bold text-emerald-400 mt-1 mb-2">Instant OTA Hotfixes</h5>
            <p className="text-xs text-zinc-400">Push critical updates over the air in 5 minutes without review queues.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
