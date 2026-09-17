'use client'

import React, { useState } from 'react'
import { Send, CheckCircle, ChevronDown } from 'lucide-react'
import emailjs from '@emailjs/browser'

// ─── EmailJS config ───────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and create a free account
// 2. Add a service (Gmail) → copy the Service ID
// 3. Create an email template → copy the Template ID
//    Template variables to use: {{from_name}}, {{from_email}}, {{company}}, {{service}}, {{message}}
// 4. Copy your Public Key from Account → API Keys
// Then replace the three values below (or put them in .env.local):
const EMAILJS_SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  ?? 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  ?? 'YOUR_PUBLIC_KEY'
// ─────────────────────────────────────────────────────────────────

type FormState = 'idle' | 'loading' | 'success' | 'error'

const services = [
  'Web Development',
  'Mobile App',
  'UI/UX Design',
  'AI & Automation',
  'Cloud & DevOps',
  'Tech Consulting',
  'Other',
]

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [status, setStatus] = useState<FormState>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          company:    form.company  || 'N/A',
          service:    form.service  || 'Not specified',
          message:    form.message,
          reply_to:   form.email,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      )
      setStatus('success')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-8">
        <div className="w-16 h-16 rounded-full bg-brand-light flex items-center justify-center mb-6">
          <CheckCircle className="w-8 h-8 text-brand" />
        </div>
        <h3 className="text-2xl font-bold text-apple-black mb-3">Message sent!</h3>
        <p className="text-apple-gray max-w-xs leading-relaxed text-sm">
          Thanks for reaching out. We'll get back to you within 24 hours at{' '}
          <span className="font-medium text-apple-black">{form.email}</span>.
        </p>
        <button
          onClick={() => {
            setStatus('idle')
            setForm({ name: '', email: '', company: '', service: '', message: '' })
          }}
          className="mt-8 text-sm text-apple-gray hover:text-apple-black transition-colors underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-white mb-2">
            Full Name <span className="text-brand">*</span>
          </label>
          <input id="contact-name" name="name" type="text" required
            value={form.name} onChange={handleChange}
            placeholder="Your name" className="input-apple" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-white mb-2">
            Email Address <span className="text-brand">*</span>
          </label>
          <input id="contact-email" name="email" type="email" required
            value={form.email} onChange={handleChange}
            placeholder="you@company.com" className="input-apple" />
        </div>
      </div>

      {/* Company */}
      <div>
        <label htmlFor="contact-company" className="block text-sm font-medium text-white mb-2">
          Company <span className="text-zinc-500 font-normal">(optional)</span>
        </label>
        <input id="contact-company" name="company" type="text"
          value={form.company} onChange={handleChange}
          placeholder="Your company name" className="input-apple" />
      </div>

      {/* Service */}
      <div>
        <label htmlFor="contact-service" className="block text-sm font-medium text-white mb-2">
          Service <span className="text-zinc-500 font-normal">(optional)</span>
        </label>
        <div className="relative">
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={[
              'input-apple w-full appearance-none pr-10 cursor-pointer transition-all duration-200',
              'focus:ring-2 focus:ring-brand/30 focus:border-brand',
              form.service ? 'text-white font-medium' : 'text-zinc-400',
            ].join(' ')}
            style={{
              background: form.service ? 'rgba(34, 197, 94, 0.15)' : '#18181a',
              borderColor: form.service ? 'rgba(34, 197, 94, 0.4)' : undefined,
            }}
          >
            <option value="" className="bg-[#18181a] text-zinc-400">Select a service…</option>
            {services.map(s => <option key={s} value={s} className="bg-[#18181a] text-white">{s}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-white mb-2">
          Tell us about your project <span className="text-brand">*</span>
        </label>
        <textarea id="contact-message" name="message" required rows={5}
          value={form.message} onChange={handleChange}
          placeholder="Describe what you're trying to build, your goals, and any relevant details..."
          className="input-apple resize-none" />
      </div>

      {/* Error state */}
      {status === 'error' && (
        <p className="text-sm text-red-400 text-center">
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
            <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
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