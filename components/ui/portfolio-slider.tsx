"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { ArrowRight, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"

/* ── Data ── */
interface Project {
  id: string
  category: string
  title: string
  tags: string[]
  description: string
  imgSrc: string
  liveHref: string
  metric: string
  metricLabel: string
}

const PROJECTS: Project[] = [
  {
    id: "careplus",
    category: "Healthcare & Medical",
    title: "CarePlus",
    tags: ["Medical Centre", "Appointment Booking", "Kandy"],
    description:
      "A premium digital experience for a leading medical centre in Kandy. Features a clean, accessible interface with specialist directories, emergency care details, and a seamless WhatsApp appointment booking system.",
    imgSrc: "/projects/careplus.png",
    liveHref: "https://careplus-mu-two.vercel.app/",
    metric: "35k+",
    metricLabel: "Patients Served",
  },
  {
    id: "late90s",
    category: "E-Commerce · Streetwear",
    title: "Late 90s",
    tags: ["E-Commerce", "WhatsApp CTA", "Sri Lanka Brand"],
    description:
      "\"Old School. New Rules.\" — A premium streetwear e-commerce store for a Sri Lankan clothing brand. Features immersive product drops, WhatsApp-based ordering, and a dark, editorial design that ships worldwide.",
    imgSrc: "/projects/late90s.png",
    liveHref: "https://www.late90s.online",
    metric: "500+",
    metricLabel: "Drops Shipped",
  },
  {
    id: "serenova",
    category: "Hospitality & Tourism",
    title: "Serenova",
    tags: ["Resort Website", "Cinematic UI", "Booking Flow"],
    description:
      "A premium resort and hospitality website featuring cinematic full-bleed visuals, an immersive property gallery, and a seamless booking flow built for luxury travelers in Sri Lanka.",
    imgSrc: "/projects/serenova.png",
    liveHref: "https://serenova-13a6.vercel.app/",
    metric: "4.9",
    metricLabel: "Star Rating",
  },
  {
    id: "evliq-logistic",
    category: "Logistics & Transport",
    title: "Evliq Logistic",
    tags: ["Business Website", "Sri Lanka", "Route Tracking"],
    description:
      "A professional business website for a logistics company featuring service pages, real-time route tracking, and a modern responsive design that converts visitors into clients.",
    imgSrc: "/projects/logistic.png",
    liveHref: "https://evliq-logistic.vercel.app/",
    metric: "98",
    metricLabel: "Performance",
  },
  {
    id: "evliq-furniture",
    category: "E-Commerce",
    title: "Evliq Furniture",
    tags: ["E-Commerce Store", "Product Gallery", "Checkout"],
    description:
      "A full-featured e-commerce platform for premium furniture. Includes rich product galleries, cart management, and a seamless checkout experience built for conversion.",
    imgSrc: "/projects/furniture.png",
    liveHref: "https://evliq-furniture.vercel.app/",
    metric: "4.9",
    metricLabel: "Client Rating",
  },
  {
    id: "evliq-bakery",
    category: "Landing Page",
    title: "Evliq Bakery",
    tags: ["Landing Page", "Local Business", "Lead Gen"],
    description:
      "A high-converting landing page for a bakery brand. Warm aesthetics, mobile-first design, and a clear call-to-action path that drives local walk-ins and online orders.",
    imgSrc: "/projects/bakery.png",
    liveHref: "https://evliq-backery.vercel.app/",
    metric: "3×",
    metricLabel: "Leads Increase",
  },
  {
    id: "evliq-gems",
    category: "Gem Industry",
    title: "Evliq Gems",
    tags: ["Custom Website", "Product Showcase", "Sri Lanka"],
    description:
      "A custom-built platform for a gemstone business. Stunning rich-media product showcase with elegant design crafted to appeal to international gem buyers.",
    imgSrc: "/projects/gems.png",
    liveHref: "https://evliq-gems.vercel.app/",
    metric: "5★",
    metricLabel: "Client Review",
  },
  {
    id: "logicpath",
    category: "SaaS Platform",
    title: "LogicPath",
    tags: ["SaaS Landing", "Analytics", "Conversion CRO"],
    description:
      "A modern SaaS landing page built with conversion-optimised UI patterns, analytics integration, and clear pricing tiers — designed to turn trial signups into paid users.",
    imgSrc: "/projects/logicpath.png",
    liveHref: "https://logicpath-landing-page.vercel.app/",
    metric: "99",
    metricLabel: "Lighthouse Score",
  },
]

const SLIDE_DURATION = 6000

export function PortfolioSlider() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const goTo = useCallback(
    (idx: number) => {
      if (transitioning || idx === active) return
      setPrev(active)
      setTransitioning(true)
      setActive(idx)
      setTimeout(() => {
        setPrev(null)
        setTransitioning(false)
      }, 700)
    },
    [active, transitioning]
  )

  const next = useCallback(() => goTo((active + 1) % PROJECTS.length), [active, goTo])
  const back = useCallback(() => goTo((active - 1 + PROJECTS.length) % PROJECTS.length), [active, goTo])

  // Auto-advance
  useEffect(() => {
    timerRef.current = setTimeout(next, SLIDE_DURATION)
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [active, next])

  const current = PROJECTS[active]

  return (
    <div className="relative w-full overflow-hidden bg-black" style={{ height: "88vh", minHeight: "580px" }}>

      {/* ── Background images ── */}
      {PROJECTS.map((p, i) => (
        <div
          key={p.id}
          className="absolute inset-0 transition-opacity"
          style={{
            opacity: i === active ? 1 : i === prev ? 0 : 0,
            transitionDuration: i === active || i === prev ? "700ms" : "0ms",
            transitionTimingFunction: "ease-in-out",
            zIndex: i === active ? 2 : i === prev ? 1 : 0,
          }}
        >
          <Image
            src={p.imgSrc}
            alt={p.title}
            fill
            priority={i === 0}
            quality={100}
            className="object-cover"
            sizes="100vw"
          />
          {/* Multi-stop cinematic overlay */}
          <div className="absolute inset-0" style={{
            background: [
              "linear-gradient(to right,",
              "  rgba(0,0,0,0.88) 0%,",
              "  rgba(0,0,0,0.55) 50%,",
              "  rgba(0,0,0,0.20) 100%",
              ")",
            ].join(" ")
          }} />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)"
          }} />
        </div>
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 h-full flex flex-col justify-between">

        {/* Top spacer (below fixed header) */}
        <div className="pt-24" />

        {/* Content */}
        <div className="px-4 sm:px-14 lg:px-20 max-w-3xl">
          {/* Category */}
          <p
            key={`cat-${active}`}
            className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-evliqMain mb-4 font-medium slider-fade-in"
          >
            {current.category}
          </p>

          {/* Title */}
          <h2
            key={`title-${active}`}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5 slider-slide-up"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            {current.title}
          </h2>

          {/* Tag pills */}
          <div
            key={`tags-${active}`}
            className="flex flex-wrap gap-2 mb-5 slider-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            {current.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] uppercase tracking-widest text-white/80 border border-white/25 rounded-sm backdrop-blur-sm"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <span className="w-1 h-1 rounded-full bg-evliqMain inline-block" />
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <p
            key={`desc-${active}`}
            className="text-sm sm:text-base text-white/70 leading-relaxed max-w-lg mb-8 slider-fade-in"
            style={{ animationDelay: "0.15s" }}
          >
            {current.description}
          </p>

          {/* CTAs */}
          <div
            key={`cta-${active}`}
            className="flex gap-3 slider-fade-in"
            style={{ animationDelay: "0.22s" }}
          >
            <a
              href={current.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-sm font-bold tracking-wide rounded-sm hover:bg-evliqMain hover:text-white transition-all duration-300 group"
            >
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              View Live Project
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-sm font-medium tracking-wide rounded-sm hover:border-evliqMain hover:text-evliqMain transition-all duration-300 backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <ExternalLink className="w-4 h-4" />
              Get Similar
            </a>
          </div>
        </div>

        {/* Bottom bar: thumbnails + counter + arrows */}
        <div className="px-4 sm:px-14 lg:px-20 pb-6 flex items-end justify-between gap-6">

          {/* Thumbnail filmstrip */}
          <div className="hidden md:flex gap-2 items-end">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(i)}
                className={`relative overflow-hidden rounded-sm transition-all duration-400 flex-shrink-0 ${
                  i === active
                    ? "opacity-100 ring-1 ring-evliqMain"
                    : "opacity-45 hover:opacity-70"
                }`}
                style={{ width: i === active ? "88px" : "60px", height: "52px" }}
                aria-label={p.title}
              >
                <Image src={p.imgSrc} alt={p.title} fill className="object-cover" sizes="100px" quality={90} />
                {i === active && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-evliqMain origin-left" style={{
                    animation: `thumb-progress ${SLIDE_DURATION}ms linear forwards`
                  }} />
                )}
              </button>
            ))}
          </div>

          {/* Slide counter + nav arrows */}
          <div className="flex items-center justify-between w-full md:w-auto gap-4 flex-shrink-0">
            <span className="text-white/40 text-xs font-mono tracking-widest">
              <span className="text-white font-semibold">{String(active + 1).padStart(2, "0")}</span>
              {" / "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button
                onClick={back}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-evliqMain hover:text-evliqMain transition-all backdrop-blur-sm"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-evliqMain hover:text-evliqMain transition-all backdrop-blur-sm"
                aria-label="Next project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Metric badge (top-right, like the 4.9 rating in the screenshot) ── */}
      <div
        key={`metric-${active}`}
        className="absolute top-28 right-8 sm:right-14 z-20 text-center px-4 py-3 rounded-sm backdrop-blur-md slider-fade-in"
        style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.15)" }}
      >
        <p className="text-2xl font-bold text-white leading-none">{current.metric}</p>
        <p className="text-[10px] uppercase tracking-widest text-white/60 mt-1">{current.metricLabel}</p>
        <div className="flex justify-center gap-0.5 mt-1.5">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-evliqMain text-[10px]">★</span>
          ))}
        </div>
      </div>

      {/* Thin progress line at very bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10 z-30">
        <div
          key={`progress-${active}`}
          className="h-full bg-evliqMain origin-left"
          style={{ animation: `thumb-progress ${SLIDE_DURATION}ms linear forwards` }}
        />
      </div>
    </div>
  )
}
