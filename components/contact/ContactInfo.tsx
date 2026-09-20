import React from 'react'
import { Mail, Clock, MapPin, Instagram } from 'lucide-react'
import { FaWhatsapp, FaTiktok } from 'react-icons/fa6'

const locations = [
  {
    country: 'United States 🇺🇸',
    address: '2737 W Arthur Ave, Chicago, IL 60645',
    whatsapp: '+1 (954) 203-8226',
    whatsappLink: 'https://wa.me/19542038226',
  },
  {
    country: 'Sri Lanka 🇱🇰',
    address: 'Beruwala, Sri Lanka',
    whatsapp: '+94 75 730 3823',
    whatsappLink: 'https://wa.me/94757303823',
  },
]

const socials = [
  { icon: Instagram, href: 'https://www.instagram.com/evliqlabs/?hl=en', label: 'Instagram' },
  { icon: FaTiktok,  href: 'https://www.tiktok.com/@evliqlabs',           label: 'TikTok'    },
  { icon: Mail,      href: 'mailto:evliqlabs@gmail.com',                  label: 'Email'     },
]

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <div className="eyebrow mb-4">Get In Touch</div>
        <h2 className="headline-md text-[#1e1e1e] mb-4">
          Let&apos;s build something <span className="gradient-text">together</span>
        </h2>
        <p className="text-zinc-600 leading-relaxed text-sm">
          Have a project in mind or just want to explore what&apos;s possible? Reach out to our teams in the US or Sri Lanka — we&apos;re always happy to chat about ideas.
        </p>
      </div>

      {/* Email & Hours */}
      {/* Email & Hours */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex items-start gap-4 p-5 rounded-apple-xl bg-white border border-black/5 hover:border-emerald-500/25 shadow-sm transition-all duration-200">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-sm">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-0.5">Email Us</div>
            <a href="mailto:evliqlabs@gmail.com" className="font-semibold text-[#1e1e1e] hover:text-emerald-600 hover:underline transition-colors text-sm">
              evliqlabs@gmail.com
            </a>
            <div className="text-xs text-zinc-500 mt-0.5">Reply within 24 hours</div>
          </div>
        </div>

        <div className="flex items-start gap-4 p-5 rounded-apple-xl bg-white border border-black/5 hover:border-emerald-500/25 shadow-sm transition-all duration-200">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-sm">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-0.5">Working Hours</div>
            <div className="font-semibold text-[#1e1e1e] text-sm">Mon – Fri, 9am – 6pm</div>
            <div className="text-xs text-zinc-500 mt-0.5">Support available 24/7</div>
          </div>
        </div>
      </div>

      {/* Global Locations */}
      <div>
        <div className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-3">Our Offices & WhatsApp</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {locations.map((loc) => (
            <div
              key={loc.country}
              className="p-5 rounded-apple-xl bg-white border border-black/5 hover:border-emerald-500/30 shadow-sm transition-all duration-200 group"
            >
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-[#1e1e1e] text-sm group-hover:text-emerald-950 transition-colors">{loc.country}</span>
              </div>
              <p className="text-xs text-zinc-600 mb-3 leading-relaxed">
                {loc.address}
              </p>
              <a
                href={loc.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
              >
                <FaWhatsapp className="w-4 h-4" />
                {loc.whatsapp}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Socials */}
      <div>
        <div className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-3">Follow Us</div>
        <div className="flex gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
              aria-label={label}
              id={`contact-social-${label.toLowerCase()}`}
              className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-zinc-600 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 shadow-sm transition-all duration-200">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Availability indicator */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50/80 border border-emerald-500/20">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0 animate-pulse" />
        <p className="text-sm text-emerald-950">
          <span className="font-bold text-emerald-900">Currently accepting new projects</span>
          {' '}— response under 24h.
        </p>
      </div>
    </div>
  )
}