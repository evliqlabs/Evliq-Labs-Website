"use client";
import { motion, Variants, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const cyclingWords = ["More Customers", "More Sales", "International Reach", "A System That Works"];

function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 60, damping: 20 });
  const sy = useSpring(y, { stiffness: 60, damping: 20 });
  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div className="fixed top-0 left-0 w-72 h-72 rounded-full pointer-events-none z-0"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%",
        background: "radial-gradient(circle, rgba(61,190,108,0.07) 0%, transparent 70%)" }} />
  );
}

function CyclingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex(p => (p + 1) % cyclingWords.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block min-w-[260px] md:min-w-[440px] text-left">
      <AnimatePresence mode="wait">
        <motion.span key={cyclingWords[index]}
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-evliqMain inline-block">
          {cyclingWords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-24 overflow-hidden z-0">
      <CursorGlow />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-evliqMain/8 blur-[140px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8a969008_1px,transparent_1px),linear-gradient(to_bottom,#8a969008_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-20 pointer-events-none" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible"
        className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto">

        {/* Speed badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="inline-flex items-center gap-2 text-xs md:text-sm border border-evliqMain/30 bg-evliqMain/10 px-4 py-1.5 rounded-full text-evliqMain">
            <span className="w-2 h-2 rounded-full bg-evliqMain animate-pulse" />
            Websites delivered in 2–5 days · Starting from LKR 75,000
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={itemVariants}
          className="text-5xl md:text-7xl font-bold tracking-tight text-evliqTextPrimary mb-4 leading-tight">
          Get <CyclingWord />
          <br />
          <span className="text-evliqTextPrimary">For Your Business</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p variants={itemVariants}
          className="max-w-2xl text-evliqTextSecondary text-lg md:text-xl leading-relaxed mb-4 mt-4">
          We build websites, web apps, and mobile apps that turn visitors into paying customers — for shops, gem businesses, and online sellers across Sri Lanka and beyond.
        </motion.p>

        {/* Guarantee line */}
        <motion.p variants={itemVariants} className="text-evliqMain text-sm font-medium mb-8">
          Free consultation · Fixed price · No upfront payment · We train your team
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <motion.a whileHover={{ scale: 1.03, boxShadow: "0px 0px 24px rgba(61,190,108,0.4)" }}
            whileTap={{ scale: 0.98 }} href="#contact"
            className="w-full sm:w-auto bg-evliqMain text-evliqBackground px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-evliqMainHover transition-colors text-base">
            Get a Free Demo
          </motion.a>
          <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
            href="https://wa.me/94757303823?text=Hi%20Evliq%20Labs%2C%20I%27d%20like%20a%20free%20demo%20for%20my%20business."
            target="_blank" rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#25D366] text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#1fb855] transition-colors text-base">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Message on WhatsApp
          </motion.a>
        </motion.div>

        {/* Trust bar */}
        <motion.div variants={itemVariants}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-evliqTextSecondary">
          {["15+ Businesses Grown", "2–5 Day Delivery", "Fixed Price Always", "Post-Launch Support"].map(item => (
            <div key={item} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-evliqMain flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span>{item}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
