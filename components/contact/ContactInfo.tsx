import React from 'react'
import { Mail, MapPin, Clock, Linkedin, Twitter, Github, MessageSquare } from 'lucide-react'

const contactDetails = [
  { icon: Mail, label: 'Email Us', value: 'hello@evliqlabs.com', href: 'mailto:hello@evliqlabs.com', sub: 'We reply within 24 hours' },
  { icon: MapPin, label: 'Located In', value: 'Colombo, Sri Lanka', href: null, sub: 'Serving clients globally' },
  { icon: Clock, label: 'Working Hours', value: 'Mon – Fri, 9am – 6pm IST', href: null, sub: 'Available for urgent matters' },
  { icon: MessageSquare, label: 'WhatsApp', value: '+94 77 000 0000', href: 'https://wa.me/9477000000', sub: 'Quick response on WhatsApp' },
]

const socials = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
]

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <div className="eyebrow mb-4">Get In Touch</div>
        <h2 className="headline-md text-apple-black mb-4">
          Let&apos;s build something{' '}
          <span className="gradient-text">together</span>
        </h2>
        <p className="text-apple-gray leading-relaxed text-sm">
          Have a project in mind or just want to explore what&apos;s possible? Reach out — we&apos;re always happy to chat about ideas, big or small.
        </p>
      </div>

      {/* Contact details */}
      <div className="space-y-3">
        {contactDetails.map(({ icon: Icon, label, value, href, sub }) => (
          <div
            key={label}
            className="flex items-start gap-4 p-5 rounded-apple-xl bg-apple-white border border-apple-border-subtle hover:border-brand/30 hover:shadow-apple-sm transition-all duration-200"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
              <Icon className="w-5 h-5 text-brand" />
            </div>
            <div>
              <div className="text-xs text-apple-gray2 font-medium uppercase tracking-wider mb-0.5">{label}</div>
              {href ? (
                <a href={href} className="font-medium text-apple-black hover:text-brand transition-colors text-sm">{value}</a>
              ) : (
                <div className="font-medium text-apple-black text-sm">{value}</div>
              )}
              <div className="text-xs text-apple-gray mt-0.5">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Socials */}
      <div>
        <div className="text-xs text-apple-gray2 uppercase tracking-widest font-medium mb-3">Follow Us</div>
        <div className="flex gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} aria-label={label}
              id={`contact-social-${label.toLowerCase()}`}
              className="w-10 h-10 rounded-xl bg-apple-white border border-apple-border flex items-center justify-center text-apple-gray hover:text-apple-black hover:border-apple-border shadow-apple-sm transition-all duration-200">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Availability indicator */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-light border border-brand/15">
        <div className="w-2.5 h-2.5 rounded-full bg-brand flex-shrink-0 animate-pulse" />
        <p className="text-sm text-apple-black">
          <span className="font-semibold text-brand">Currently accepting new projects</span>
          {' '}— usually respond under 24h.
        </p>
      </div>
    </div>
  )
}
