"use client"

/* 
  Premium testimonials with:
  - Aurora mesh gradient background (glassmorphism foundation)
  - Glassmorphism cards (backdrop-blur + semi-transparent)
  - Horizontal scroll on mobile, masonry-ish grid on desktop
  - Quote mark accent, star rating, gradient avatar ring
*/

const TESTIMONIALS = [
  {
    name: "Roshan Perera",
    role: "Owner",
    company: "Evliq Gems",
    avatar: "RP",
    color: "#3dbe6c",
    text: "Evliq Labs transformed our gem business online. Within 2 weeks of launching we started getting inquiries from international buyers. The design is stunning and our clients absolutely love it.",
    rating: 5,
    tag: "E-Commerce",
  },
  {
    name: "Amali Fernando",
    role: "Founder",
    company: "Late 90s",
    avatar: "AF",
    color: "#6366f1",
    text: "They built our entire streetwear store with WhatsApp checkout. Orders started flowing in on day one. The team understood our brand vibe perfectly — dark, edgy, real. Exactly what we wanted.",
    rating: 5,
    tag: "Streetwear Brand",
  },
  {
    name: "Kasun Silva",
    role: "Manager",
    company: "Evliq Logistic",
    avatar: "KS",
    color: "#f59e0b",
    text: "Professional, fast, and they delivered exactly what they promised. Our logistics website now brings in 3× more leads. I'd recommend Evliq Labs to any business in Sri Lanka without hesitation.",
    rating: 5,
    tag: "Business Website",
  },
  {
    name: "Dinali Jayawardena",
    role: "Owner",
    company: "Evliq Bakery",
    avatar: "DJ",
    color: "#ec4899",
    text: "We needed a website urgently and they delivered in 4 days. Beautiful design, mobile-friendly, and our local orders doubled in the first month. An amazing team — fast, reliable, talented.",
    rating: 5,
    tag: "Landing Page",
  },
  {
    name: "Tharaka Bandara",
    role: "Director",
    company: "Evliq Furniture",
    avatar: "TB",
    color: "#14b8a6",
    text: "The e-commerce store they built is world-class. Product pages, cart, checkout — all flawless. Our online revenue now exceeds our physical store. Best investment we've made for our business.",
    rating: 5,
    tag: "E-Commerce",
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-evliqMain text-base">★</span>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-lBorder grain-overlay aurora-bg">
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-evliqMain bg-evliqMain/10 border border-evliqMain/20 rounded-full backdrop-blur-sm">
            ★ Client Stories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-lText">
            Trusted by Businesses<br />
            <span className="text-evliqMain">Across Sri Lanka</span>
          </h2>
          <p className="text-lTextMuted max-w-xl mx-auto">
            Real people. Real projects. Real results — every word is from a client who trusted us.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className={`relative rounded-2xl p-6 flex flex-col gap-4
                transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl
                ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
              `}
              style={{
                background: "rgba(255,255,255,0.70)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.85)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
              }}
            >
              {/* Large decorative quote mark */}
              <span
                className="absolute top-4 right-5 text-6xl leading-none font-serif select-none pointer-events-none"
                style={{ color: t.color, opacity: 0.10 }}
                aria-hidden
              >
                "
              </span>

              {/* Tag pill */}
              <span
                className="self-start text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full"
                style={{ background: `${t.color}18`, color: t.color }}
              >
                {t.tag}
              </span>

              {/* Stars */}
              <Stars />

              {/* Quote text */}
              <p className="text-lText text-sm leading-relaxed flex-1 relative z-10">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Divider */}
              <div
                className="h-px w-full rounded-full"
                style={{
                  background: `linear-gradient(to right, ${t.color}40, transparent)`
                }}
              />

              {/* Author */}
              <div className="flex items-center gap-3">
                {/* Avatar with gradient ring */}
                <div className="relative flex-shrink-0">
                  <div
                    className="absolute -inset-0.5 rounded-full opacity-60 blur-[2px]"
                    style={{ background: t.color }}
                  />
                  <div
                    className="relative w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}
                  >
                    {t.avatar}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-lText leading-tight">{t.name}</p>
                  <p className="text-xs text-lTextMuted">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust line */}
        <p className="text-center text-sm text-lTextMuted mt-10">
          Join{" "}
          <span className="font-bold text-lText">15+ businesses</span>{" "}
          across Sri Lanka who chose Evliq Labs.{" "}
          <a href="#contact" className="text-evliqMain font-semibold hover:underline">
            Start your project →
          </a>
        </p>
      </div>
    </section>
  )
}
