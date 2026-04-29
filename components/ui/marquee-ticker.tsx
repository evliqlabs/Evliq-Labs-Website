"use client"

/* 
  Infinite scrolling marquee ticker — used by Vercel, Linear, Webflow
  Shows industry keywords + project types to build instant authority
*/

const ITEMS = [
  "Business Websites",
  "E-Commerce Stores",
  "SaaS Platforms",
  "Landing Pages",
  "Mobile Apps",
  "WhatsApp Integration",
  "SEO & Performance",
  "Award-Winning Design",
  "2–5 Day Delivery",
  "Free Consultation",
  "Custom Design",
  "React & Next.js",
  "Stripe Payments",
  "Cloud Hosting",
  "Website Maintenance",
  "Conversion Focused",
]

function Dot() {
  return <span className="w-1.5 h-1.5 rounded-full bg-evliqMain flex-shrink-0 opacity-60" />
}

export function MarqueeTicker() {
  // Duplicate for seamless loop
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="w-full overflow-hidden py-4 bg-lBg border-y border-lBorder select-none">
      {/* Fade edges */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #ffffff, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #ffffff, transparent)" }} />

        {/* Scrolling track */}
        <div className="marquee-track flex items-center gap-8 w-max">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-lTextMuted whitespace-nowrap">
              <Dot />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
