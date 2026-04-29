"use client"

import { useEffect, useRef, useState } from "react"

const STATS = [
  { value: 15,  suffix: "+",  label: "Businesses Grown",   sub: "Across Sri Lanka" },
  { value: 5,   suffix: " Days", label: "Avg. Delivery",   sub: "From brief to launch" },
  { value: 100, suffix: "%",  label: "Satisfaction Rate",  sub: "Happy clients always" },
  { value: 3,   suffix: "×",  label: "Avg. Lead Increase", sub: "Measured post-launch" },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const steps = 80
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref} className="tabular-nums">{count}{suffix}</span>
}

export function StatsBar() {
  return (
    <section className="relative bg-evliqBackground overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[200px] bg-evliqMain/8 blur-[100px] rounded-full pointer-events-none" />

      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-evliqMain/40 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {STATS.map((s) => (
            <div key={s.label} className="group text-center">
              {/* Number */}
              <p className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white mb-1">
                <AnimatedNumber target={s.value} suffix={s.suffix} />
              </p>

              {/* Green accent line */}
              <div className="w-8 h-0.5 bg-evliqMain mx-auto my-3 rounded-full group-hover:w-14 transition-all duration-500" />

              {/* Label */}
              <p className="text-sm font-semibold text-evliqTextPrimary uppercase tracking-widest">
                {s.label}
              </p>
              <p className="text-xs text-evliqTerminalGray mt-1">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-evliqMain/30 to-transparent" />
    </section>
  )
}
