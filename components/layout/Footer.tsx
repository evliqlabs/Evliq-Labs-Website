import React from 'react'
import Link from 'next/link'
import { Zap, Mail, MapPin,Instagram } from 'lucide-react'
import { FaTiktok } from "react-icons/fa6";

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
  {
    icon: Instagram,
    href: "https://www.instagram.com/evliqlabs/?hl=en",
    label: "Instagram",
  },
  {
    icon: FaTiktok,
    href: "https://www.tiktok.com/@evliqlabs",
    label: "TikTok",
  },
  {
    icon: Mail,
    href: "mailto:evliqlabs@gmail.com",
    label: "Email",
  },
];

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-apple-white border-t border-apple-border-subtle pt-24 pb-12">
      <div className="container-custom">
        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand/About */}
          <div className="col-span-2 pr-0 lg:pr-8">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group w-fit" id="footer-logo">
              <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center shadow-brand transition-all duration-300 group-hover:shadow-brand-lg">
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight text-apple-black">
                Evliq <span className="gradient-text">Labs</span>
              </span>
            </Link>
            <p className="text-apple-gray leading-relaxed mb-6 text-sm max-w-sm">
              We design and build premium, high-performance web applications, mobile apps, and custom AI systems tailored to elevate your business.
            </p>
            <div className="flex items-center gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    id={`footer-social-${label.toLowerCase()}`}
                    className="w-9 h-9 rounded-xl bg-white border border-apple-border flex items-center justify-center text-apple-gray hover:text-brand hover:border-brand/30 transition-all duration-200 shadow-apple-sm"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
            </div>
          </div>

          {/* Map through categories */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="col-span-1">
              <h4 className="text-apple-black font-semibold text-xs tracking-wider uppercase mb-5">
                {category}
              </h4>
              <ul className="space-y-3.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-apple-gray hover:text-apple-black transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Info bar / contact */}
        <div className="border-t border-apple-border-subtle py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <a
              href="mailto:hello@evliqlabs.com"
              className="flex items-center gap-2.5 text-sm text-apple-gray hover:text-brand transition-colors duration-200 font-medium"
              id="footer-email"
            >
              <Mail className="w-4 h-4 text-brand flex-shrink-0" />
              hello@evliqlabs.com
            </a>
            <div className="flex items-center gap-2.5 text-sm text-apple-gray font-medium">
              <MapPin className="w-4 h-4 text-brand flex-shrink-0" />
              Colombo, Sri Lanka
            </div>
          </div>
          <div className="text-xs text-apple-gray">
            Premium Digital Studio · Empowering businesses worldwide.
          </div>
        </div>

        {/* Bottom copyright and legal */}
        <div className="border-t border-apple-border-subtle pt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-xs text-apple-gray">
            <span>© {year} Evliq Labs. All rights reserved.</span>
            <div className="hidden sm:flex gap-4">
              <Link href="#" className="hover:underline">Privacy Policy</Link>
              <span className="text-apple-border">|</span>
              <Link href="#" className="hover:underline">Terms of Service</Link>
            </div>
          </div>
          <div className="text-xs text-apple-gray">
           
          </div>
        </div>
      </div>
    </footer>
  )
}
