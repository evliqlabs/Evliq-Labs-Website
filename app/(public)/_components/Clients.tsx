"use client";
import { motion } from "framer-motion";

const clients = [
  {
    name: "RetailPro Lanka",
    industry: "Retail",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <rect x="4" y="12" width="32" height="20" rx="3" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M13 12V9a7 7 0 0114 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="20" cy="22" r="3" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    name: "DeliverNow",
    industry: "Logistics",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <path d="M4 14h20v16H4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M24 18h8l4 6v6h-12V18z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <circle cx="10" cy="31" r="3" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="30" cy="31" r="3" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    name: "LogiCore",
    industry: "Operations",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <rect x="5" y="5" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="23" y="5" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="5" y="23" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="23" y="23" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    name: "MediBook",
    industry: "Healthcare",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <rect x="5" y="5" width="30" height="30" rx="6" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M20 13v14M13 20h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Ceylon Street",
    industry: "E-Commerce",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <path d="M6 8h4l3 16h14l3-12H12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="18" cy="30" r="2.5" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="27" cy="30" r="2.5" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    name: "BuildSmart LK",
    industry: "Construction",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <path d="M5 34h30M10 34V18l10-10 10 10v16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="16" y="24" width="8" height="10" rx="1" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    name: "SwiftPay",
    industry: "FinTech",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <rect x="4" y="10" width="32" height="22" rx="4" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M4 17h32" stroke="currentColor" strokeWidth="1.8"/>
        <rect x="8" y="23" width="8" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    name: "AgroTrack",
    industry: "Agriculture",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <path d="M20 34V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M20 20c0-8 10-12 14-8-4 0-8 4-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 24c0-6-10-10-14-6 4 0 8 3 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 34h24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Clients() {
  return (
    <section className="py-20 px-6 bg-evliqLightSurface border-t border-evliqLightBorder">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-evliqLightTextSecondary text-sm font-semibold uppercase tracking-widest mb-3">
            Trusted By
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-evliqLightText mb-4">
            Businesses across <span className="text-evliqMain">Sri Lanka</span>
          </h2>
          <p className="text-evliqLightTextSecondary max-w-md mx-auto text-sm leading-relaxed">
            From retail and logistics to healthcare and fintech — we've helped businesses across industries build better software.
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group flex flex-col items-center gap-3 p-6 bg-white rounded-2xl border border-evliqLightBorder hover:border-evliqMain/40 hover:shadow-md transition-all duration-300 cursor-default"
            >
              {/* Icon mark */}
              <div className="w-14 h-14 rounded-2xl bg-evliqLightSurface border border-evliqLightBorder flex items-center justify-center text-evliqLightTextSecondary group-hover:bg-evliqMain group-hover:text-white group-hover:border-evliqMain transition-all duration-300 shadow-sm">
                {client.icon}
              </div>
              <div className="text-center">
                <p className="text-evliqLightText font-semibold text-sm leading-tight">{client.name}</p>
                <p className="text-evliqLightTextSecondary text-xs mt-0.5">{client.industry}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-between gap-5 p-7 bg-white rounded-2xl border border-evliqLightBorder"
        >
          <div>
            <p className="text-evliqLightText font-bold text-lg">Want to be our next success story?</p>
            <p className="text-evliqLightTextSecondary text-sm mt-1">Let's talk about your project — no commitment required.</p>
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-shrink-0 bg-evliqMain text-white px-7 py-3.5 rounded-xl text-sm font-semibold hover:bg-evliqMainHover transition-colors"
          >
            Get a Free Consultation →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
