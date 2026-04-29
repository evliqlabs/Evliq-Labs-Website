"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"

const NAV_LINKS = [
  { label: "Services",  href: "#services"  },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why Us",    href: "#why-us"    },
]

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/evliqlabs/",
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@evliqlabs",
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.28 8.28 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/>
      </svg>
    ),
  },
]

const LIGHT_THRESHOLD_VH = 0.85

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lightMode, setLightMode] = useState(false)

  useEffect(() => {
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      setLightMode(y > window.innerHeight * LIGHT_THRESHOLD_VH)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false) }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const navLinkClass = lightMode
    ? "relative px-4 py-2 text-sm font-medium text-gray-600 hover:text-lText rounded-lg transition-all duration-200 group"
    : "relative px-4 py-2 text-sm font-medium text-evliqTextSecondary hover:text-evliqTextPrimary rounded-lg transition-all duration-200 group"

  const pillClass = lightMode
    ? "absolute inset-0 rounded-lg bg-lSurface/0 group-hover:bg-lSurface transition-all duration-200"
    : "absolute inset-0 rounded-lg bg-evliqSurface/0 group-hover:bg-evliqSurface/60 transition-all duration-200"

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        lightMode
          ? "bg-white/95 backdrop-blur-2xl border-b border-lBorder shadow-sm"
          : scrolled
            ? "bg-evliqBackground/95 backdrop-blur-2xl shadow-[0_1px_0_rgba(255,255,255,0.06)] border-b border-evliqSurface2/40"
            : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="relative flex items-center group">
          <span className="absolute -inset-2 rounded-xl bg-evliqMain/0 group-hover:bg-evliqMain/8 blur-lg transition-all duration-500" />
          <span className="relative text-xl font-extrabold tracking-tight bg-gradient-to-r from-evliqMain via-evliqMain/90 to-evliqMain/70 bg-clip-text text-transparent">
            Evliq Labs
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className={navLinkClass}>
              <span className={pillClass} />
              <span className="relative">{l.label}</span>
            </a>
          ))}
        </nav>

        {/* Right side — social icons + CTA */}
        <div className="flex items-center gap-2">

          {/* Premium social icon buttons */}
          <div className="hidden md:flex items-center gap-1 mr-2">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`relative group p-2 rounded-lg transition-all duration-200 ${
                  lightMode
                    ? "text-gray-400 hover:text-gray-900 hover:bg-gray-100"
                    : "text-evliqTextSecondary/60 hover:text-evliqMain hover:bg-evliqSurface/60"
                }`}
              >
                {/* Glow on hover (dark mode only) */}
                {!lightMode && (
                  <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm bg-evliqMain/20" />
                )}
                <span className="relative">{s.icon}</span>
              </a>
            ))}

            {/* Thin vertical divider */}
            <span className={`w-px h-5 mx-1 rounded-full ${lightMode ? "bg-gray-200" : "bg-white/10"}`} />
          </div>

          {/* Contact CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold text-white
              bg-evliqMain hover:bg-evliqMainHover
              shadow-lg shadow-evliqMain/20 hover:shadow-evliqMain/35
              transition-all duration-300 group"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className={`md:hidden p-2 rounded-lg transition-all ${
              lightMode
                ? "text-gray-500 hover:text-lText hover:bg-lSurface"
                : "text-evliqTextSecondary hover:text-evliqTextPrimary hover:bg-evliqSurface/50"
            }`}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className={`md:hidden backdrop-blur-2xl border-t px-4 py-5 space-y-1 ${lightMode ? "bg-white border-lBorder" : "bg-evliqBackground/98 border-evliqSurface2/40"}`}>
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                lightMode
                  ? "text-gray-600 hover:text-lText hover:bg-lSurface"
                  : "text-evliqTextSecondary hover:text-evliqTextPrimary hover:bg-evliqSurface/50"
              }`}
            >
              {l.label}
            </a>
          ))}

          {/* Mobile social icons row */}
          <div className="flex items-center gap-2 px-4 py-2">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`p-2.5 rounded-xl border transition-all ${
                  lightMode
                    ? "text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-900"
                    : "text-evliqTextSecondary border-evliqSurface2/40 hover:border-evliqMain/40 hover:text-evliqMain"
                }`}
              >
                {s.icon}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 mt-3 px-4 py-3 bg-evliqMain hover:bg-evliqMainHover text-white text-sm font-bold rounded-xl shadow-lg shadow-evliqMain/20 transition-all duration-200"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}

      {/* Gradient bottom accent line */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-evliqMain/30 to-transparent transition-opacity duration-500 ${lightMode ? "opacity-30" : "opacity-100"}`} />
    </header>
  )
}
