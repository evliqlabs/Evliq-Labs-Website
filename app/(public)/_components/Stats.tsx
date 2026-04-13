"use client";
import { useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

const stats = [
  { value: 15, suffix: "+", label: "Businesses Grown", desc: "Across Sri Lanka" },
  { value: 60, suffix: "%", label: "Less Manual Work", desc: "Average saving for clients" },
  { value: 5, suffix: " days", label: "Fastest Delivery", desc: "For standard websites" },
  { value: 100, suffix: "%", label: "Fixed Pricing", desc: "No hidden costs, ever" },
];

function Counter({ from, to, suffix }: { from: number; to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  useEffect(() => {
    if (inView && ref.current) {
      const c = animate(from, to, { duration: 2, ease: "easeOut",
        onUpdate(v) { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
      return () => c.stop();
    }
  }, [inView, from, to, suffix]);
  return <span ref={ref}>{from}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="bg-evliqLight border-b border-evliqLightBorder">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`p-10 md:p-14 flex flex-col items-center text-center border-evliqLightBorder
              ${i < 2 ? "border-b md:border-b-0" : ""}
              ${i % 2 === 0 ? "border-r" : ""}
              md:border-r md:last:border-r-0`}>
            <div className="text-4xl md:text-5xl font-bold text-evliqMain mb-2 tracking-tight">
              <Counter from={0} to={s.value} suffix={s.suffix} />
            </div>
            <p className="text-evliqLightText font-semibold text-base mb-1">{s.label}</p>
            <p className="text-evliqLightTextSecondary text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
