"use client";
import { motion, Variants } from "framer-motion";

const packages = [
  {
    name: "Starter",
    tag: "Perfect for small businesses",
    price: "LKR 75,000",
    priceNote: "one-time payment",
    highlight: false,
    cta: "Start Today",
    desc: "Get online fast with a professional website that looks great and gets you found by customers.",
    features: [
      "Professional business website",
      "Up to 5 pages",
      "Mobile responsive design",
      "Contact form & WhatsApp button",
      "Google-ready SEO setup",
      "Delivered in 2–5 days",
      "1 month free support",
    ],
  },
  {
    name: "Growth",
    tag: "Most Popular",
    price: "LKR 200,000",
    priceNote: "one-time payment",
    highlight: true,
    cta: "Get Started",
    desc: "A complete web app or advanced website with a backend system to manage your business properly.",
    features: [
      "Full web app or advanced website",
      "Custom admin dashboard",
      "Database & user management",
      "Payment gateway integration",
      "WhatsApp & email automation",
      "Delivered in 4–6 weeks",
      "3 months free support",
      "Staff training included",
    ],
  },
  {
    name: "Business",
    tag: "For growing operations",
    price: "LKR 350,000",
    priceNote: "one-time payment",
    highlight: false,
    cta: "Let's Talk",
    desc: "Full ERP, mobile app, or gem business platform built exactly for how your business works.",
    features: [
      "Custom ERP / mobile app / POS",
      "Multi-user roles & permissions",
      "Advanced reporting & analytics",
      "Multi-branch or multi-location",
      "API integrations",
      "Delivered in 6–10 weeks",
      "6 months free support",
      "Full team training",
    ],
  },
];

export default function Pricing() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="pricing" className="py-24 px-6 bg-evliqLight">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-5">
          <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-evliqLightText leading-tight mb-4">
            Affordable Prices. <span className="text-evliqMain">Professional Results.</span>
          </h2>
          <p className="text-evliqLightTextSecondary text-lg leading-relaxed">
            No hidden fees. No surprises. We give you a fixed price before we start — and we stick to it.
          </p>
        </div>

        {/* Guarantee strip */}
        <div className="flex flex-wrap gap-3 mb-12">
          {["Free consultation", "Fixed price — no surprises", "On-time or you get a discount", "We train your team", "No upfront payment"].map(g => (
            <div key={g} className="flex items-center gap-1.5 text-sm text-evliqLightTextSecondary bg-evliqLightSurface border border-evliqLightBorder px-3 py-1.5 rounded-full">
              <svg className="w-3.5 h-3.5 text-evliqMain flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
              {g}
            </div>
          ))}
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <motion.div key={pkg.name} variants={itemVariants}
              className={`relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1
                ${pkg.highlight ? "border-evliqMain shadow-xl shadow-evliqMain/10 bg-white" : "border-evliqLightBorder bg-white hover:border-evliqMain/40 hover:shadow-md"}`}>

              {pkg.highlight && (
                <div className="bg-evliqMain text-white text-xs font-bold uppercase tracking-widest text-center py-2.5">
                  ★ Most Popular
                </div>
              )}

              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-evliqLightTextSecondary uppercase tracking-widest mb-2 block">{pkg.tag}</span>
                <h3 className="text-2xl font-bold text-evliqLightText mb-3">{pkg.name}</h3>

                <div className="mb-2">
                  <span className={`text-4xl font-bold ${pkg.highlight ? "text-evliqMain" : "text-evliqLightText"}`}>{pkg.price}</span>
                </div>
                <p className="text-xs text-evliqLightTextSecondary mb-4">{pkg.priceNote}</p>
                <p className="text-evliqLightTextSecondary text-sm leading-relaxed mb-6">{pkg.desc}</p>

                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm text-evliqLightTextSecondary">
                      <svg className="w-4 h-4 text-evliqMain flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <motion.a href="#contact" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition-all duration-300
                    ${pkg.highlight ? "bg-evliqMain text-white hover:bg-evliqMainHover"
                      : "border border-evliqLightBorder text-evliqLightText hover:border-evliqMain hover:text-evliqMain"}`}>
                  {pkg.cta} →
                </motion.a>
              </div>
              {pkg.highlight && <div className="absolute bottom-0 left-0 right-0 h-1 bg-evliqMain" />}
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <p className="text-evliqLightTextSecondary text-sm mb-1">Need something bigger? We build enterprise platforms, AI systems, and SaaS products too.</p>
          <a href="#contact" className="text-evliqMain hover:underline underline-offset-4 text-sm font-semibold">Get a custom quote →</a>
        </div>
      </div>
    </section>
  );
}
