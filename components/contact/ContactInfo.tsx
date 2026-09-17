import React from 'react'
import { Mail, Clock, MessageSquare, Instagram } from 'lucide-react'
import { FaTiktok } from 'react-icons/fa6'

const contactDetails = [
  { icon: Mail, label: 'Email Us', value: 'evliqlabs@gmail.com', href: 'mailto:evliqlabs@gmail.com', sub: 'We reply within 24 hours' },
  { icon: Clock, label: 'Working Hours', value: 'Mon – Fri, 9am – 6pm IST', href: null, sub: 'Available for urgent matters' },
  { icon: MessageSquare, label: 'WhatsApp', value: '+1 954 203 8226', href: 'https://wa.me/19542038226', sub: 'Quick response on WhatsApp' },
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
          Let&apos;s build something{' '}
          <span className="gradient-text">together</span>
        </h2>
        <p className="text-zinc-600 leading-relaxed text-sm">
          Have a project in mind or just want to explore what&apos;s possible? Reach out — we&apos;re always happy to chat about ideas, big or small.
        </p>
      </div>

      {/* Contact details */}
      <div className="space-y-3">
        {contactDetails.map(({ icon: Icon, label, value, href, sub }) => (
          <div
            key={label}
            className="flex items-start gap-4 p-5 rounded-apple-xl bg-white border border-black/5 hover:border-black/15 shadow-sm transition-all duration-200"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#1e1e1e] flex items-center justify-center shadow-sm">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider mb-0.5">{label}</div>
              {href ? (
                <a href={href} className="font-semibold text-[#1e1e1e] hover:underline transition-colors text-sm">{value}</a>
              ) : (
                <div className="font-semibold text-[#1e1e1e] text-sm">{value}</div>
              )}
              <div className="text-xs text-zinc-500 mt-0.5">{sub}</div>
            </div>
          </div>
        ))}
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
              className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-[#1e1e1e] hover:bg-[#1e1e1e] hover:text-white shadow-sm transition-all duration-200">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Availability indicator */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-black/5 border border-black/10">
        <div className="w-2.5 h-2.5 rounded-full bg-[#1e1e1e] flex-shrink-0 animate-pulse" />
        <p className="text-sm text-[#1e1e1e]">
          <span className="font-bold text-[#1e1e1e]">Currently accepting new projects</span>
          {' '}— usually respond under 24h.
        </p>
      </div>
    </div>
  )
}