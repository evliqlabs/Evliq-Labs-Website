"use client";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { useState } from "react";

const problems = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    text: "Managing stock in notebooks or spreadsheets",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    text: "Writing invoices manually on paper or Word",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    text: "No system to track buyers or repeat customers",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
    text: "Losing track of gem details — weight, origin, price",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.115 5.19l.319 1.913A6 6 0 008.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.723-.723a8.7 8.7 0 002.288-4.042 1.087 1.087 0 00-.358-1.099l-1.33-1.108c-.251-.209-.582-.299-.905-.245l-1.17.195a1.125 1.125 0 01-.98-.314l-.295-.295a1.125 1.125 0 010-1.591l.13-.132a1.125 1.125 0 011.3-.21l.603.302a.809.809 0 001.086-1.086L14.25 7.5l1.256-.837a4.5 4.5 0 001.528-1.732l.146-.292" />
      </svg>
    ),
    text: "No digital catalogue for international buyers",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    text: "Export documentation done manually with errors",
  },
];

const solutions = [
  {
    target: "Gemstone Dealers",
    color: "emerald",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-9 5.25-9-5.25v-2.25" />
      </svg>
    ),
    features: [
      "Gem inventory with weight, cut, origin & price tracking",
      "Custom invoicing & billing software",
      "Client database with purchase history",
      "Stock alerts for low inventory",
      "Daily sales & profit reports",
      "Mobile app for on-the-go management",
    ],
    result: "Stop losing track of your gems. Know exactly what you have, what it's worth, and who bought it.",
  },
  {
    target: "Gem Exporters",
    color: "blue",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.115 5.19l.319 1.913A6 6 0 008.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.723-.723a8.7 8.7 0 002.288-4.042 1.087 1.087 0 00-.358-1.099l-1.33-1.108c-.251-.209-.582-.299-.905-.245l-1.17.195a1.125 1.125 0 01-.98-.314l-.295-.295a1.125 1.125 0 010-1.591l.13-.132a1.125 1.125 0 011.3-.21l.603.302a.809.809 0 001.086-1.086L14.25 7.5l1.256-.837a4.5 4.5 0 001.528-1.732l.146-.292" />
      </svg>
    ),
    features: [
      "International buyer CRM with full communication history",
      "Export order & shipment tracking system",
      "Certificate & documentation management",
      "Multi-currency invoicing (USD, EUR, LKR)",
      "Secure online gem catalogue for overseas buyers",
      "Automated export reports & analytics",
    ],
    result: "Build trust with international buyers through a professional, secure digital platform that handles your entire export workflow.",
  },
  {
    target: "Jewelry Shops",
    color: "amber",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    features: [
      "Jewelry POS system with fast, accurate billing",
      "Inventory tracking by metal type, gem type & design",
      "Custom order & repair job management",
      "Customer loyalty program & purchase history",
      "WhatsApp order notifications to customers",
      "Daily, weekly & monthly sales reports",
    ],
    result: "Give your customers a modern experience while cutting down hours of admin work — all in one easy-to-use system.",
  },
];

const faqs = [
  {
    q: "Do I need technical knowledge to use the software?",
    a: "Not at all. We build everything to be simple and easy to use. We also provide full training and ongoing support after launch.",
  },
  {
    q: "How long does it take to build?",
    a: "Depending on complexity, most gem business software takes 4–10 weeks. We give you a clear timeline before we start.",
  },
  {
    q: "Can the software work in Sinhala or Tamil?",
    a: "Yes. We can build multilingual systems that support Sinhala, Tamil, and English — whatever your team needs.",
  },
  {
    q: "What does it cost?",
    a: "Starting from LKR 150,000 for basic systems, and LKR 300,000+ for full enterprise platforms. We provide a fixed price quote after the free consultation — no surprises.",
  },
  {
    q: "Can I access it on my phone?",
    a: "Yes. All our systems are mobile responsive and we can build dedicated iOS and Android apps if needed.",
  },
];

export default function GemIndustryPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState(0);

  const colorMap: Record<string, string> = {
    emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    amber: "bg-amber-50 border-amber-200 text-amber-700",
  };
  const iconColorMap: Record<string, string> = {
    emerald: "bg-emerald-100 text-emerald-600 border-emerald-200",
    blue: "bg-blue-100 text-blue-600 border-blue-200",
    amber: "bg-amber-100 text-amber-600 border-amber-200",
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="bg-evliqLight">

      {/* Hero */}
      <section className="relative bg-evliqBackground overflow-hidden pt-32 pb-24 px-6 text-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8a969008_1px,transparent_1px),linear-gradient(to_bottom,#8a969008_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-evliqMain/10 blur-[120px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-evliqMain/30 bg-evliqMain/10 text-evliqMain text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-evliqMain animate-pulse" />
            Built for Sri Lanka's Gem & Jewelry Industry
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-evliqTextPrimary mb-6 leading-tight">
            Software Built for<br />
            <span className="text-evliqMain">Gem & Jewelry Businesses</span>
          </h1>

          <p className="text-evliqTextSecondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether you're a gemstone dealer, exporter, or jewelry shop — we build custom software that manages your stock, clients, invoices, and orders all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, boxShadow: "0 0 24px rgba(61,190,108,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="bg-evliqMain text-evliqBackground px-8 py-4 rounded-xl font-semibold hover:bg-evliqMainHover transition-colors"
            >
              Get a Free Consultation
            </motion.a>
            <motion.a
              href="#solutions"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="border border-evliqTextPrimary/20 text-evliqTextPrimary px-8 py-4 rounded-xl hover:border-evliqMain hover:text-evliqMain transition-all"
            >
              See What We Build →
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Problems */}
      <section className="py-20 px-6 bg-evliqLightSurface border-b border-evliqLightBorder">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">Sound Familiar?</p>
          <h2 className="text-3xl md:text-4xl font-bold text-evliqLightText mb-4">
            The challenges most gem businesses face
          </h2>
          <p className="text-evliqLightTextSecondary mb-12 max-w-xl mx-auto">
            These are the problems we hear from gem and jewelry businesses every day — and exactly what we solve.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {problems.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="flex items-start gap-3 p-5 bg-white rounded-2xl border border-evliqLightBorder text-left"
              >
                <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-400 flex-shrink-0">
                  {p.icon}
                </div>
                <p className="text-evliqLightText text-sm leading-relaxed font-medium">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-24 px-6 bg-evliqLight">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">Our Solutions</p>
            <h2 className="text-3xl md:text-4xl font-bold text-evliqLightText mb-4">
              Tailored for your type of business
            </h2>
            <p className="text-evliqLightTextSecondary max-w-xl mx-auto">
              We don't build generic software. Every system is designed specifically for how your business works.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {solutions.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200
                  ${activeTab === i
                    ? "bg-evliqMain text-white border-evliqMain shadow-lg shadow-evliqMain/20"
                    : "bg-white text-evliqLightTextSecondary border-evliqLightBorder hover:border-evliqMain/40"
                  }`}
              >
                {s.target}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {solutions.map((s, i) =>
              activeTab === i ? (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="grid md:grid-cols-2 gap-8 items-start"
                >
                  {/* Left */}
                  <div className="p-8 bg-evliqLightSurface rounded-2xl border border-evliqLightBorder">
                    <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 ${iconColorMap[s.color]}`}>
                      {s.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-evliqLightText mb-6">
                      For {s.target}
                    </h3>
                    <ul className="space-y-3">
                      {s.features.map((f, fi) => (
                        <li key={fi} className="flex items-start gap-3 text-sm text-evliqLightTextSecondary">
                          <svg className="w-4 h-4 text-evliqMain flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right */}
                  <div className="flex flex-col gap-6">
                    <div className={`p-6 rounded-2xl border ${colorMap[s.color]}`}>
                      <p className="font-semibold text-base leading-relaxed">{s.result}</p>
                    </div>

                    <div className="p-6 bg-evliqLightSurface rounded-2xl border border-evliqLightBorder">
                      <p className="text-xs font-semibold text-evliqLightTextSecondary uppercase tracking-widest mb-3">Typical Delivery</p>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-evliqLightText">4–10</p>
                          <p className="text-xs text-evliqLightTextSecondary">weeks</p>
                        </div>
                        <div className="w-px h-10 bg-evliqLightBorder" />
                        <div className="text-center">
                          <p className="text-2xl font-bold text-evliqMain">Free</p>
                          <p className="text-xs text-evliqLightTextSecondary">consultation</p>
                        </div>
                        <div className="w-px h-10 bg-evliqLightBorder" />
                        <div className="text-center">
                          <p className="text-2xl font-bold text-evliqLightText">Fixed</p>
                          <p className="text-xs text-evliqLightTextSecondary">price quote</p>
                        </div>
                      </div>
                    </div>

                    <motion.a
                      href={`https://wa.me/94757303823?text=Hi%20Evliq%20Labs%2C%20I%27m%20a%20${encodeURIComponent(s.target.toLowerCase())}%20and%20I%27d%20like%20to%20discuss%20a%20software%20solution.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-xl font-semibold hover:bg-[#1fb855] transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Chat with us on WhatsApp
                    </motion.a>
                  </div>
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Why Evliq for Gem Industry */}
      <section className="py-20 px-6 bg-evliqLightSurface border-t border-evliqLightBorder">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">Why Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-evliqLightText mb-12">
            Why gem businesses choose Evliq Labs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Built for Sri Lanka", desc: "We understand the local gem trade — how it works, what you need, and the challenges you face daily.", icon: "🇱🇰" },
              { title: "Fixed Price, No Surprises", desc: "You get a clear quote before we start. No hidden costs, no scope creep, no unexpected bills.", icon: "💰" },
              { title: "We Train Your Team", desc: "We don't just hand over the software — we train your staff and stay available for support after launch.", icon: "🎓" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="p-7 bg-white rounded-2xl border border-evliqLightBorder text-left hover:border-evliqMain/40 hover:shadow-md transition-all duration-300"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-evliqLightText mb-2">{item.title}</h3>
                <p className="text-evliqLightTextSecondary text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-evliqLight border-t border-evliqLightBorder">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-evliqLightText">Common questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-evliqLightBorder rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-evliqLightText pr-4">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 w-6 h-6 rounded-full border border-evliqLightBorder flex items-center justify-center text-evliqLightTextSecondary"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-evliqLightTextSecondary text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 px-6 bg-evliqBackground relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-evliqMain/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-evliqMain/30 bg-evliqMain/10 text-evliqMain text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-evliqMain animate-pulse" />
              Free consultation — no commitment
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-evliqTextPrimary mb-6">
              Ready to modernize your <span className="text-evliqMain">gem business?</span>
            </h2>
            <p className="text-evliqTextSecondary text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Book a free call and we'll show you exactly what we can build for your business — no technical knowledge required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:evliqlabs@gmail.com"
                whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(61,190,108,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="bg-evliqMain text-evliqBackground px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-evliqMainHover transition-colors"
              >
                Book a Free Call
              </motion.a>
              <motion.a
                href="https://wa.me/94757303823?text=Hi%20Evliq%20Labs%2C%20I%27m%20interested%20in%20software%20for%20my%20gem%20business."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#25D366] text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#1fb855] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
