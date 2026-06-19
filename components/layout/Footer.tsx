import React from 'react'
import Link from 'next/link'
import { Zap, Twitter, Linkedin, Github, Mail, MapPin } from 'lucide-react'

const footerLinks = {
  Company: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Our Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'Web Development', href: '/services' },
    { label: 'Mobile Apps', href: '/services' },
    { label: 'UI/UX Design', href: '/services' },
    { label: 'AI & Automation', href: '/services' },
    { label: 'Cloud Solutions', href: '/services' },
  ],
  Resources: [
    { label: 'Case Studies', href: '/work' },
    { label: 'Blog', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-apple-white border-t border-apple-border-subtle">
      {/* Main */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group w-fit" id="footer-logo">
              <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center shadow-brand transition-all duration-300 group-hover:shadow-brand-lg">
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight text-apple-black">
                Evliq <span className="gradient-text">Labs</span>
              </span>
            </Link>

            <p className="text-apple-gray leading-relaxed mb-6 max-w-xs text-sm">
              Sri Lanka&apos;s premium digital studio — crafting world-class web, mobile, and AI solutions that drive real business impact.
            </p>

            <div className="space-y-2.5 mb-6">
              <a
                href="mailto:hello@evliqlabs.com"
                className="flex items-center gap-2.5 text-sm text-apple-gray hover:text-brand transition-colors duration-200"
                id="footer-email"
              >
                <Mail className="w-4 h-4 text-brand flex-shrink-0" />
                hello@evliqlabs.com
              </a>
              <div className="flex items-center gap-2.5 text-sm text-apple-gray">
                <MapPin className="w-4 h-4 text-brand flex-shrink-0" />
                Colombo, Sri Lanka
              </div>
            </div>

            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  id={`footer-social-${label.toLowerCase()}`}
                  className="w-9 h-9 rounded-xl bg-white border border-apple-border flex items-center justify-center text-apple-gray hover:text-brand hover:border-brand/30 transition-all duration-200 shadow-apple-sm"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-apple-black font-semibold text-sm tracking-wide mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-apple-gray hover:text-brand transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-apple-border-subtle">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-apple-gray">
            © {year} Evliq Labs. All rights reserved.
          </p>
          <p className="text-sm text-apple-gray">
            Crafted with <span className="text-brand">♥</span> in Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  )
}
