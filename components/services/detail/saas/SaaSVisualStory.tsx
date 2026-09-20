'use client'

import React, { useState } from 'react'
import {
  Database,
  ShieldCheck,
  CreditCard,
  Users,
  CheckCircle2,
  Lock,
  Key,
} from 'lucide-react'

type TenantId = 'acme' | 'globex'
type PlanTier = 'starter' | 'pro' | 'enterprise'

interface TenantData {
  id: TenantId
  name: string
  subdomain: string
  usersCount: number
  plan: string
  records: { id: string; clientName: string; amount: string; status: string }[]
}

const tenants: Record<TenantId, TenantData> = {
  acme: {
    id: 'acme',
    name: 'Acme Logistics Inc.',
    subdomain: 'acme.app.evliqlabs.com',
    usersCount: 14,
    plan: 'Pro Plan ($99/mo)',
    records: [
      { id: 'INV-401', clientName: 'Rotterdam Port Transit', amount: '$4,250.00', status: 'Paid' },
      { id: 'INV-402', clientName: 'Bremen Freight Logistics', amount: '$1,890.00', status: 'Pending' },
      { id: 'INV-403', clientName: 'Antwerp Cargo Ltd', amount: '$8,120.00', status: 'Paid' },
    ],
  },
  globex: {
    id: 'globex',
    name: 'Globex Health Partners',
    subdomain: 'globex.app.evliqlabs.com',
    usersCount: 38,
    plan: 'Enterprise ($499/mo)',
    records: [
      { id: 'INV-801', clientName: 'Zurich Medical Diagnostics', amount: '$12,400.00', status: 'Paid' },
      { id: 'INV-802', clientName: 'Geneva BioTech Labs', amount: '$6,850.00', status: 'Processing' },
    ],
  },
}

const planTiers: Record<
  PlanTier,
  {
    name: string
    price: string
    billing: string
    seats: string
    features: { name: string; included: boolean }[]
  }
> = {
  starter: {
    name: 'Starter Tier',
    price: '$29',
    billing: '/month per workspace',
    seats: 'Up to 3 active seats',
    features: [
      { name: 'Multi-tenant database isolation', included: true },
      { name: 'Self-serve Stripe billing portal', included: true },
      { name: 'Email & password authentication', included: true },
      { name: 'Granular Role-Based Access Control (RBAC)', included: false },
      { name: 'Custom domain mapping (CNAME)', included: false },
      { name: 'SOC2-ready audit logging', included: false },
    ],
  },
  pro: {
    name: 'Pro Tier',
    price: '$99',
    billing: '/month per workspace',
    seats: 'Up to 15 active seats',
    features: [
      { name: 'Multi-tenant database isolation', included: true },
      { name: 'Self-serve Stripe billing portal', included: true },
      { name: 'Email & password authentication', included: true },
      { name: 'Granular Role-Based Access Control (RBAC)', included: true },
      { name: 'Custom domain mapping (CNAME)', included: true },
      { name: 'SOC2-ready audit logging', included: false },
    ],
  },
  enterprise: {
    name: 'Enterprise Tier',
    price: '$499',
    billing: '/month per workspace',
    seats: 'Unlimited team seats',
    features: [
      { name: 'Multi-tenant database isolation', included: true },
      { name: 'Self-serve Stripe billing portal', included: true },
      { name: 'Email & password authentication', included: true },
      { name: 'Granular Role-Based Access Control (RBAC)', included: true },
      { name: 'Custom domain mapping (CNAME)', included: true },
      { name: 'SOC2-ready audit logging', included: true },
    ],
  },
}

const rbacMatrix = [
  { role: 'Owner', billing: true, invite: true, export: true, edit: true, view: true },
  { role: 'Admin', billing: false, invite: true, export: true, edit: true, view: true },
  { role: 'Editor', billing: false, invite: false, export: false, edit: true, view: true },
  { role: 'Viewer', billing: false, invite: false, export: false, edit: false, view: true },
]

export default function SaaSVisualStory() {
  const [selectedTenant, setSelectedTenant] = useState<TenantId>('acme')
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>('pro')

  const tenant = tenants[selectedTenant]
  const currentPlan = planTiers[selectedPlan]

  return (
    <div id="process-story" className="space-y-16 py-12">
      {/* SECTION 1: MULTI-TENANT DATA ISOLATION */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Database className="w-4 h-4" />
            Architecture In Action
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Zero-Leakage Multi-Tenant Data Architecture
          </h2>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            In modern SaaS, different customer organizations must never see each other’s data. We enforce strict database isolation via PostgreSQL Row-Level Security (RLS) and cryptographic tenant scoping.
          </p>
        </div>

        {/* Interactive Tenant Switcher */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
            Simulate Active Workspace:
          </span>
          <button
            onClick={() => setSelectedTenant('acme')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedTenant === 'acme'
                ? 'bg-[#1e1e1e] text-white shadow-sm'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            Tenant A: Acme Logistics
          </button>
          <button
            onClick={() => setSelectedTenant('globex')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedTenant === 'globex'
                ? 'bg-[#1e1e1e] text-white shadow-sm'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            Tenant B: Globex Health
          </button>
        </div>

        {/* Live Tenant Dashboard Simulation */}
        <div className="bg-[#fbfbfd] rounded-2xl p-6 border border-black/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/5 pb-4 mb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <h3 className="text-base font-bold text-[#1e1e1e]">{tenant.name}</h3>
              </div>
              <p className="text-xs font-mono text-zinc-400 mt-0.5">{tenant.subdomain}</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-zinc-200/80 text-zinc-700 font-mono">
                {tenant.usersCount} Active Seats
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-bold">
                {tenant.plan}
              </span>
            </div>
          </div>

          {/* Records Table for this Tenant */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-black/5 text-zinc-400 font-mono uppercase tracking-wider">
                  <th className="pb-2.5">Invoice ID</th>
                  <th className="pb-2.5">Client Record</th>
                  <th className="pb-2.5">Billed Amount</th>
                  <th className="pb-2.5">Status</th>
                  <th className="pb-2.5 text-right">RLS Security Boundary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {tenant.records.map((rec) => (
                  <tr key={rec.id} className="text-zinc-700">
                    <td className="py-3 font-mono font-bold text-[#1e1e1e]">{rec.id}</td>
                    <td className="py-3 font-medium">{rec.clientName}</td>
                    <td className="py-3 font-mono">{rec.amount}</td>
                    <td className="py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-500/20">
                        {rec.status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono text-[11px] text-emerald-600">
                      scoped: tenant_{tenant.id}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Under-the-hood SQL Box */}
          <div className="mt-5 p-3.5 bg-[#1e1e1e] rounded-xl text-[11px] font-mono text-zinc-300 flex items-center justify-between">
            <div>
              <span className="text-zinc-500">SELECT * FROM invoices WHERE </span>
              <span className="text-emerald-400">workspace_id = &apos;{tenant.id}&apos;</span>
              <span className="text-zinc-500"> AND user_role_has(auth.uid(), &apos;view&apos;);</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] uppercase font-bold flex-shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Isolated
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STRIPE SUBSCRIPTION & ENTITLEMENT GATING */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <CreditCard className="w-4 h-4" />
            Monetization Engine
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Automated Stripe Billing & Feature Entitlements
          </h2>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            We connect Stripe webhooks directly to your application&apos;s feature gates. As soon as a client upgrades or downgrades, access to features and seat limits updates instantly.
          </p>
        </div>

        {/* Plan Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {(['starter', 'pro', 'enterprise'] as PlanTier[]).map((p) => {
            const isSelected = selectedPlan === p
            const item = planTiers[p]
            return (
              <button
                key={p}
                onClick={() => setSelectedPlan(p)}
                className={`text-left p-5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'border-[#1e1e1e] bg-[#fbfbfd] ring-2 ring-[#1e1e1e]/10 shadow-md'
                    : 'border-black/5 bg-white hover:border-black/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    {item.name}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  )}
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-black text-[#1e1e1e]">{item.price}</span>
                  <span className="text-xs text-zinc-400">{item.billing}</span>
                </div>
                <p className="text-xs font-medium text-emerald-700">{item.seats}</p>
              </button>
            )
          })}
        </div>

        {/* Feature Gates for Selected Tier */}
        <div className="bg-[#fbfbfd] rounded-2xl p-6 border border-black/10">
          <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-4">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
              Feature Gating Middleware for {currentPlan.name}
            </span>
            <span className="text-xs font-mono text-zinc-400">Status: Active Subscription</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentPlan.features.map((feat, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border flex items-center gap-3 text-xs font-medium ${
                  feat.included
                    ? 'bg-white border-black/5 text-zinc-800'
                    : 'bg-zinc-100/50 border-black/5 text-zinc-400'
                }`}
              >
                {feat.included ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                )}
                <span>{feat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: GRANULAR RBAC ACCESS CONTROL MATRIX */}
      <section className="bg-white rounded-apple-2xl p-8 md:p-12 border border-black/10 shadow-lg">
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <Users className="w-4 h-4" />
            Security & Compliance
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1e1e] tracking-tight mb-3">
            Role-Based Access Control (RBAC)
          </h2>
          <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
            Enterprise buyers require strict permission tiers before signing agreements. We build a configurable RBAC matrix that lets company owners control exactly what each team member can view, edit, or export.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs bg-[#fbfbfd] rounded-2xl border border-black/10 overflow-hidden">
            <thead>
              <tr className="border-b border-black/10 bg-zinc-100/70 text-zinc-600 font-bold uppercase tracking-wider">
                <th className="p-4">Workspace Role</th>
                <th className="p-4">Billing & Stripe Portal</th>
                <th className="p-4">Invite Team Members</th>
                <th className="p-4">Export Raw Data</th>
                <th className="p-4">Create / Edit Content</th>
                <th className="p-4">Read Only</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {rbacMatrix.map((row) => (
                <tr key={row.role} className="text-zinc-700">
                  <td className="p-4 font-bold text-[#1e1e1e] flex items-center gap-2">
                    <Key className="w-3.5 h-3.5 text-zinc-400" />
                    {row.role}
                  </td>
                  <td className="p-4">
                    {row.billing ? (
                      <span className="text-emerald-600 font-bold">Allowed</span>
                    ) : (
                      <span className="text-zinc-300">Restricted</span>
                    )}
                  </td>
                  <td className="p-4">
                    {row.invite ? (
                      <span className="text-emerald-600 font-bold">Allowed</span>
                    ) : (
                      <span className="text-zinc-300">Restricted</span>
                    )}
                  </td>
                  <td className="p-4">
                    {row.export ? (
                      <span className="text-emerald-600 font-bold">Allowed</span>
                    ) : (
                      <span className="text-zinc-300">Restricted</span>
                    )}
                  </td>
                  <td className="p-4">
                    {row.edit ? (
                      <span className="text-emerald-600 font-bold">Allowed</span>
                    ) : (
                      <span className="text-zinc-300">Restricted</span>
                    )}
                  </td>
                  <td className="p-4">
                    <span className="text-emerald-600 font-bold">Allowed</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
