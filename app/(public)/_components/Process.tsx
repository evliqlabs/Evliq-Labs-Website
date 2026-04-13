"use client";
import { motion, Variants } from "framer-motion";

const steps = [
  {
    id: "01", title: "Free Consultation",
    desc: "We start with a free call to understand your business, your goals, and what you need built. No commitment required.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" /></svg>,
  },
  {
    id: "02", title: "Planning & Design",
    desc: "We map out your project — features, design, timeline, and budget — so you know exactly what you're getting.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" /></svg>,
  },
  {
    id: "03", title: "Development",
    desc: "Our team builds your product in sprints with regular updates, demos, and full visibility every step of the way.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" /></svg>,
  },
  {
    id: "04", title: "Launch & Support",
    desc: "We deploy your product and stay on hand after launch. You're never left on your own as your business grows.",
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>,
  },
];

export default function Process() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="process" className="py-24 px-6 bg-evliqLightSurface">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-3">How It Works</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-evliqLightText leading-tight mb-5">
            From idea to launch — <span className="text-evliqMain">we handle everything.</span>
          </h2>
          <p className="text-evliqLightTextSecondary text-lg leading-relaxed">
            Simple, transparent process. Here's what working with Evliq Labs looks like from day one.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 relative"
        >
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-evliqLightBorder -z-0" />

          {steps.map((step, i) => (
            <motion.div key={step.id} variants={itemVariants} className="relative group">
              <div className="flex md:flex-col items-start gap-5 md:gap-0">
                {/* Circle */}
                <div className="w-14 h-14 shrink-0 rounded-full bg-white border-2 border-evliqLightBorder flex items-center justify-center text-evliqMain group-hover:border-evliqMain group-hover:bg-evliqMain group-hover:text-white transition-all duration-400 relative md:mb-6 z-10 shadow-sm">
                  {step.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-evliqMain uppercase tracking-wider mb-1">Step {step.id}</p>
                  <h3 className="text-lg font-bold text-evliqLightText mb-2 group-hover:text-evliqMain transition-colors">{step.title}</h3>
                  <p className="text-sm text-evliqLightTextSecondary leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-evliqLightTextSecondary mb-5">Ready to get started? The first call is completely free.</p>
          <a href="#contact" className="inline-flex items-center gap-2 bg-evliqMain text-white px-8 py-4 rounded-xl font-semibold hover:bg-evliqMainHover transition-colors">
            Book a Free Consultation →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
