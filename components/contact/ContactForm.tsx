'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, CheckCircle, ChevronDown, Check, Globe, Smartphone, Palette, Cpu, Cloud, Code, Layers } from 'lucide-react'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  ?? 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  ?? 'YOUR_PUBLIC_KEY'

type FormState = 'idle' | 'loading' | 'success' | 'error'

interface ServiceOption {
  label: string
  icon: any
}

const serviceOptions: ServiceOption[] = [
  { label: 'Web Development', icon: Globe },
  { label: 'Mobile App', icon: Smartphone },
  { label: 'UI/UX Design', icon: Palette },
  { label: 'AI & Automation', icon: Cpu },
  { label: 'Cloud & DevOps', icon: Cloud },
  { label: 'Tech Consulting', icon: Code },
  { label: 'Other', icon: Layers },
]

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [status, setStatus] = useState<FormState>('idle')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // 1. Primary: Server API endpoint powered by Resend (hello@contact.evliqlabs.com -> evliqlabs@gmail.com)
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setStatus('success')
        return
      }

      // 2. Fallback: Direct client-side Web3Forms dispatch
      const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'f96e020e-da59-478d-a82f-5c411e693772'
      const web3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3Key,
          name: form.name,
          email: form.email,
          company: form.company || 'N/A',
          service: form.service || 'General Inquiry',
          message: form.message,
          subject: `[Evliq Labs Inquiry] ${form.service || 'New Project'} from ${form.name}`,
          from_name: 'Evliq Labs Website',
        }),
      })

      const web3Data = await web3Res.json()
      if (web3Data.success) {
        setStatus('success')
        return
      }

      // 3. Fallback: EmailJS
      if (
        EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
        EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY'
      ) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            name: form.name,
            from_name: form.name,
            email: form.email,
            from_email: form.email,
            company: form.company || 'N/A',
            service: form.service || 'General Inquiry',
            message: form.message,
            reply_to: form.email,
            time: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
          },
          {
            publicKey: EMAILJS_PUBLIC_KEY,
          }
        )
        setStatus('success')
        return
      }

      setStatus('error')
    } catch (err) {
      console.error('Contact form submission error:', err)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-8">
        <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-500/20 flex items-center justify-center mb-6">
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-bold text-[#1e1e1e] mb-3">Message sent!</h3>
        <p className="text-zinc-600 max-w-xs leading-relaxed text-sm">
          Thanks for reaching out. We&apos;ll get back to you within 24 hours at{' '}
          <span className="font-semibold text-[#1e1e1e]">{form.email}</span>.
        </p>
        <button
          onClick={() => {
            setStatus('idle')
            setForm({ name: '', email: '', company: '', service: '', message: '' })
          }}
          className="mt-8 text-sm text-zinc-600 hover:text-[#1e1e1e] transition-colors underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  const selectedOptionObj = serviceOptions.find(o => o.label === form.service)

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1e1e1e] mb-2">
            Full Name <span className="text-zinc-400">*</span>
          </label>
          <input id="contact-name" name="name" type="text" required
            value={form.name} onChange={handleChange}
            placeholder="Your name" className="input-apple" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#1e1e1e] mb-2">
            Email Address <span className="text-zinc-400">*</span>
          </label>
          <input id="contact-email" name="email" type="email" required
            value={form.email} onChange={handleChange}
            placeholder="you@company.com" className="input-apple" />
        </div>
      </div>

      {/* Company */}
      <div>
        <label htmlFor="contact-company" className="block text-sm font-semibold text-[#1e1e1e] mb-2">
          Company <span className="text-zinc-400 font-normal">(optional)</span>
        </label>
        <input id="contact-company" name="company" type="text"
          value={form.company} onChange={handleChange}
          placeholder="Your company name" className="input-apple" />
      </div>

      {/* Custom Styled Service Dropdown Selector */}
      <div className="relative" ref={dropdownRef}>
        <label className="block text-sm font-semibold text-[#1e1e1e] mb-2">
          Service <span className="text-zinc-400 font-normal">(optional)</span>
        </label>
        <button
          type="button"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className={`custom-select-trigger ${form.service ? 'border-[#22c52e] bg-white text-[#1e1e1e]' : ''}`}
        >
          <span className="flex items-center gap-2 text-sm font-medium">
            {selectedOptionObj ? (
              <>
                <selectedOptionObj.icon className="w-4 h-4 text-[#22c52e]" />
                <span className="text-[#1e1e1e] font-semibold">{form.service}</span>
              </>
            ) : (
              <span className="text-zinc-400">Select a service…</span>
            )}
          </span>
          <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-[#22c52e]' : ''}`} />
        </button>

        {/* Floating Custom Options Menu */}
        {dropdownOpen && (
          <div className="custom-select-menu animate-fade-up">
            {serviceOptions.map((opt) => {
              const Icon = opt.icon
              const isSelected = form.service === opt.label
              return (
                <div
                  key={opt.label}
                  onClick={() => {
                    setForm(prev => ({ ...prev, service: isSelected ? '' : opt.label }))
                    setDropdownOpen(false)
                  }}
                  className={`custom-select-item ${isSelected ? 'custom-select-item-selected' : ''}`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-[#22c52e]' : 'text-zinc-400'}`} />
                    <span>{opt.label}</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#22c52e]" />}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#1e1e1e] mb-2">
          Tell us about your project <span className="text-zinc-400">*</span>
        </label>
        <textarea id="contact-message" name="message" required rows={5}
          value={form.message} onChange={handleChange}
          placeholder="Describe what you're trying to build, your goals, and any relevant details..."
          className="input-apple resize-none" />
      </div>

      {/* Error state */}
      {status === 'error' && (
        <p className="text-sm text-red-500 text-center font-medium">
          Something went wrong. Please try again or email us directly at{' '}
          <a href="mailto:evliqlabs@gmail.com" className="underline">evliqlabs@gmail.com</a>.
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        id="contact-submit"
        disabled={status === 'loading'}
        className="btn-apple-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  )
}