import React from 'react'
import Link from 'next/link'
import { Mail, Instagram, MapPin } from 'lucide-react'
import { FaWhatsapp, FaTiktok } from 'react-icons/fa6'
import Logo from '@/components/ui/Logo'

const footerLinks = {
  Company: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Our Work', href: '/#featured-work' },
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
    { label: 'Case Studies', href: '/#featured-work' },
    { label: 'Blog', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}

const socials = [
  {
    icon: Instagram,
    href: 'https://www.instagram.com/evliqlabs/?hl=en',
    label: 'Instagram',
  },
  {
    icon: FaTiktok,
    href: 'https://www.tiktok.com/@evliqlabs',
    label: 'TikTok',
  },
  {
    icon: Mail,
    href: 'mailto:evliqlabs@gmail.com',
    label: 'Email',
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1e1e1e] text-white border-t border-white/10 pt-20 pb-12">
      <div className="container-custom">
        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand/About */}
          <div className="col-span-2 pr-0 lg:pr-8">
            <Logo variant="white" className="mb-5" id="footer-logo" />
            <p className="text-zinc-400 leading-relaxed mb-6 text-sm max-w-sm">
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
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 transition-all duration-200 shadow-sm"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Map through categories */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="col-span-1">
              <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-5">
                {category}
              </h4>
              <ul className="space-y-3.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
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
        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 text-xs text-zinc-400">
            <a
              href="mailto:evliqlabs@gmail.com"
              className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors duration-200 font-medium"
              id="footer-email"
            >
              <Mail className="w-4 h-4 text-zinc-300 flex-shrink-0" />
              evliqlabs@gmail.com
            </a>
            <span className="hidden lg:inline text-white/20">|</span>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-zinc-300 flex-shrink-0" />
              <span>Chicago, IL, USA 🇺🇸</span>
              <a href="https://wa.me/19542038226" target="_blank" rel="noopener noreferrer" className="ml-1 text-[#10B981] hover:underline flex items-center gap-1 font-semibold">
                <FaWhatsapp className="w-3.5 h-3.5" /> +1 (954) 203-8226
              </a>
            </div>
            <span className="hidden lg:inline text-white/20">|</span>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-zinc-300 flex-shrink-0" />
              <span>Beruwala, Sri Lanka 🇱🇰</span>
              <a href="https://wa.me/94757303823" target="_blank" rel="noopener noreferrer" className="ml-1 text-[#10B981] hover:underline flex items-center gap-1 font-semibold">
                <FaWhatsapp className="w-3.5 h-3.5" /> +94 75 730 3823
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright and legal */}
        <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-xs text-zinc-500">
            <span>© {year} Evliq Labs. All rights reserved.</span>
            <div className="hidden sm:flex gap-4">
              <Link href="#" className="hover:underline hover:text-zinc-300">Privacy Policy</Link>
              <span className="text-white/20">|</span>
              <Link href="#" className="hover:underline hover:text-zinc-300">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
