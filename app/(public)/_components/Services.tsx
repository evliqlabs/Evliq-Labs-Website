"use client";
import React, { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";

const services = [
  {
    id: "01", title: "Business Website",
    tagline: "Your best salesperson — working 24/7",
    desc: "A fast, modern website that looks premium, loads instantly, and turns visitors into customers. Perfect for shops, gem businesses, restaurants, and service providers.",
    result: "Get found by customers online — locally and internationally",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>,
    features: ["Mobile responsive design", "Fast loading speed", "Contact & WhatsApp integration", "Google-ready SEO setup", "Delivered in 2–5 days"],
    startingAt: "LKR 75,000",
    timeline: "2–5 days",
  },
  {
    id: "02", title: "Web App / Platform",
    tagline: "Run your entire business from one screen",
    desc: "From stock management to order tracking and invoicing — we build custom platforms that replace spreadsheets, notebooks, and manual work for good.",
    result: "Save 3+ hours every day and eliminate costly errors",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" /></svg>,
    features: ["Custom admin dashboard", "Database & API integration", "User roles & permissions", "Reports & analytics", "Mobile accessible"],
    startingAt: "LKR 200,000",
    timeline: "4–8 weeks",
  },
  {
    id: "03", title: "Mobile App",
    tagline: "Put your business in your customer's pocket",
    desc: "iOS and Android apps that keep customers coming back — with push notifications, loyalty programs, and a seamless buying experience they'll love.",
    result: "Keep customers engaged and coming back automatically",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 15.75h3" /></svg>,
    features: ["iOS & Android", "Push notifications", "Offline capability", "Customer loyalty features", "App Store submission"],
    startingAt: "LKR 300,000",
    timeline: "6–10 weeks",
  },
  {
    id: "04", title: "Gem Business Software",
    tagline: "Built for the gem trade — not a generic product",
    desc: "Inventory, invoicing, buyer CRM, export tracking, and an international online catalogue — all in one system built exactly for how gem businesses work.",
    result: "Attract international buyers and close more export deals",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-9 5.25-9-5.25v-2.25" /></svg>,
    features: ["Gem inventory with full details", "International buyer CRM", "Multi-currency invoicing", "Online gem catalogue", "Export documentation"],
    startingAt: "LKR 250,000",
    timeline: "5–9 weeks",
  },
  {
    id: "05", title: "POS System",
    tagline: "Faster billing. Fewer errors. Happier customers.",
    desc: "Built for retail shops, restaurants, and jewelry stores — fast checkout, real-time stock sync, multi-branch support, and daily reports in seconds.",
    result: "Cut checkout time in half and never lose track of stock",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>,
    features: ["Fast billing & receipts", "Real-time stock sync", "Daily profit reports", "Multi-branch support", "Works offline"],
    startingAt: "LKR 150,000",
    timeline: "3–6 weeks",
  },
  {
    id: "06", title: "AI & Automation",
    tagline: "Let software do the work — while you sleep",
    desc: "AI chatbots, automated reports, smart notifications, and workflow automation that save your team hours every day.",
    result: "Automate repetitive tasks and focus on growing your business",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" /></svg>,
    features: ["AI chatbot for your website", "Automated WhatsApp replies", "Smart sales reports", "Email & notification automation", "Custom AI tools"],
    startingAt: "LKR 300,000",
    timeline: "4–8 weeks",
  },
];

export default function Services() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="services" className="py-24 px-6 bg-evliqLight">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-6">
          <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">What We Build</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-evliqLightText leading-tight mb-4">
            Everything Your Business Needs <span className="text-evliqMain">to Win Online</span>
          </h2>
          <p className="text-evliqLightTextSecondary text-lg leading-relaxed">
            We don't just build things. We build the right thing — designed to get you more customers and grow your revenue.
          </p>
        </div>

        {/* Price disclaimer */}
        <div className="inline-flex items-center gap-2 mb-14 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-700">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
          Prices shown are starting points. Final cost depends on your requirements — contact us for a free quote.
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => {
            const isOpen = expanded === s.id;
            return (
              <motion.div key={s.id} variants={itemVariants}
                onClick={() => setExpanded(isOpen ? null : s.id)}
                className={`group relative flex flex-col p-7 rounded-2xl border cursor-pointer transition-all duration-300
                  ${isOpen ? "border-evliqMain bg-evliqLight shadow-lg shadow-evliqMain/8 -translate-y-1"
                    : "border-evliqLightBorder bg-evliqLight hover:border-evliqMain/50 hover:shadow-md hover:-translate-y-0.5"}`}>

                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 transition-all duration-300
                  ${isOpen ? "bg-evliqMain text-white border-evliqMain"
                    : "bg-evliqLightSurface border-evliqLightBorder text-evliqMain group-hover:bg-evliqMain group-hover:text-white group-hover:border-evliqMain"}`}>
                  {s.icon}
                </div>

                <p className="text-xs font-semibold text-evliqMain uppercase tracking-wider mb-1">{s.tagline}</p>
                <h3 className={`font-bold text-xl mb-2 transition-colors ${isOpen ? "text-evliqMain" : "text-evliqLightText group-hover:text-evliqMain"}`}>
                  {s.title}
                </h3>
                <p className="text-evliqLightTextSecondary text-sm leading-relaxed mb-3 flex-grow">{s.desc}</p>

                {/* Result pill */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-evliqMain flex-shrink-0" />
                  <p className="text-xs font-semibold text-evliqMain">{s.result}</p>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="border-t border-evliqLightBorder pt-4 mt-2 space-y-4">
                        <ul className="space-y-2">
                          {s.features.map(f => (
                            <li key={f} className="flex items-center gap-2 text-sm text-evliqLightTextSecondary">
                              <svg className="w-4 h-4 text-evliqMain flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                              {f}
                            </li>
                          ))}
                        </ul>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-evliqLightSurface rounded-xl p-3 border border-evliqLightBorder">
                            <p className="text-xs text-evliqLightTextSecondary mb-1">Starting at</p>
                            <p className="text-sm font-bold text-evliqMain">{s.startingAt}</p>
                          </div>
                          <div className="bg-evliqLightSurface rounded-xl p-3 border border-evliqLightBorder">
                            <p className="text-xs text-evliqLightTextSecondary mb-1">Delivery</p>
                            <p className="text-sm font-bold text-evliqLightText">{s.timeline}</p>
                          </div>
                        </div>
                        <a href="#contact" onClick={e => e.stopPropagation()}
                          className="w-full flex items-center justify-center gap-2 bg-evliqMain text-white py-3 rounded-xl text-sm font-semibold hover:bg-evliqMainHover transition-colors">
                          Get a Free Quote →
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!isOpen && (
                  <div className="mt-auto pt-4 border-t border-evliqLightBorder flex items-center justify-between text-sm text-evliqLightTextSecondary group-hover:text-evliqMain transition-colors">
                    <span className="font-semibold text-evliqMain">{s.startingAt}</span>
                    <span className="opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">See details →</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
