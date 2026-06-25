'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <>
      <motion.header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'nav-glass py-3' : 'bg-transparent py-5'
        )}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <nav className="container-custom flex items-center justify-between">
          {/* Logo */}
    <Link href="/" className="flex items-center group relative" id="navbar-logo">
  <img 
    src="/logo-icon-nobg.png" 
    alt="EvliqLabs Icon" 
    className="w-10 h-10 object-contain transition-all duration-300 group-hover:scale-105" 
  />
  <span className="text-3xl font-bold tracking-[0.01em] absolute left-8">
    <span className="text-gray-900">vliq</span>
    <span className="text-[#22C55E] ml-1">Labs</span>
  </span>
</Link>
   
          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    id={`nav-${link.label.toLowerCase()}`}
                    className={clsx(
                      'relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'text-apple-black bg-apple-border/40'
                        : 'text-apple-gray hover:text-apple-black hover:bg-apple-white'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              id="nav-cta"
              className="btn-apple-primary text-sm px-5 py-2.5"
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            id="navbar-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-full text-apple-gray hover:bg-apple-white transition-all duration-200"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-72 z-50 md:hidden bg-white/95 backdrop-blur-xl shadow-apple-xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              <div className="p-6 pt-20 relative h-full">
                {/* Close Button inside Sidebar */}
                <button
                  onClick={() => setMobileOpen(false)}
                  className="absolute top-5 right-5 p-2 rounded-full text-apple-gray hover:bg-apple-white transition-all duration-200"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
                <ul className="space-y-1">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={clsx(
                            'flex items-center px-4 py-3.5 rounded-2xl text-base font-medium transition-all duration-200',
                            isActive
                              ? 'text-apple-black bg-apple-white font-semibold'
                              : 'text-apple-gray hover:text-apple-black hover:bg-apple-white'
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-6 pt-6 border-t border-apple-border-subtle">
                  <Link
                    href="/contact"
                    className="btn-apple-primary w-full justify-center"
                  >
                    Start a Project
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
