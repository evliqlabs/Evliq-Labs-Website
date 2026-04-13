"use client";
import { motion } from "framer-motion";

const marqueeItems = [
  "Web Development",
  "Mobile Apps",
  "POS Systems",
  "AI & Automation",
  "Cloud Infrastructure",
  "Business Management",
  "UI/UX Design",
  "Enterprise Platforms",
  "Sri Lanka",
  "Scalable Software",
];

const doubled = [...marqueeItems, ...marqueeItems];

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden border-y border-evliqTextPrimary/8 bg-evliqSurface/30 py-4">
      {/* Left fade */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-evliqSurface/30 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-evliqSurface/30 to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex items-center whitespace-nowrap"
        >
          {doubled.map((item, i) => (
            <div key={i} className="flex items-center gap-6 px-6">
              <span className="text-sm font-medium text-evliqTextSecondary tracking-wide">{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-evliqMain/40 flex-shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
