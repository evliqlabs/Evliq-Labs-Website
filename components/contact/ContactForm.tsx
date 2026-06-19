'use client'

import React, { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

type FormState = 'idle' | 'loading' | 'success'

const services = ['Web Development', 'Mobile App', 'UI/UX Design', 'AI & Automation', 'Cloud & DevOps', 'Tech Consulting', 'Other']

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' })
  const [status, setStatus] = useState<FormState>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-8">
        <div className="w-16 h-16 rounded-full bg-brand-light flex items-center justify-center mb-6">
          <CheckCircle className="w-8 h-8 text-brand" />
        </div>
        <h3 className="text-2xl font-bold text-apple-black mb-3">Message sent!</h3>
        <p className="text-apple-gray max-w-xs leading-relaxed text-sm">
          Thanks for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <button
          onClick={() => { setStatus('idle'); setForm({ name: '', email: '', company: '', service: '', budget: '', message: '' }) }}
          className="mt-8 text-sm text-apple-gray hover:text-apple-black transition-colors underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="contact-form" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-apple-black mb-2">
            Full Name <span className="text-brand">*</span>
          </label>
          <input id="contact-name" name="name" type="text" required value={form.name} onChange={handleChange}
            placeholder="Your name" className="input-apple" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-apple-black mb-2">
            Email Address <span className="text-brand">*</span>
          </label>
          <input id="contact-email" name="email" type="email" required value={form.email} onChange={handleChange}
            placeholder="you@company.com" className="input-apple" />
        </div>
      </div>

      <div>
        <label htmlFor="contact-company" className="block text-sm font-medium text-apple-black mb-2">
          Company <span className="text-apple-gray2 font-normal">(optional)</span>
        </label>
        <input id="contact-company" name="company" type="text" value={form.company} onChange={handleChange}
          placeholder="Your company name" className="input-apple" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-service" className="block text-sm font-medium text-apple-black mb-2">
            Service
          </label>
          <select id="contact-service" name="service" value={form.service} onChange={handleChange} className="input-apple">
            <option value="">Select a service</option>
            {services.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="contact-budget" className="block text-sm font-medium text-apple-black mb-2">
            Budget (USD)
          </label>
          <select id="contact-budget" name="budget" value={form.budget} onChange={handleChange} className="input-apple">
            <option value="">Select budget</option>
            <option>$1k – $5k</option>
            <option>$5k – $15k</option>
            <option>$15k – $50k</option>
            <option>$50k+</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-apple-black mb-2">
          Tell us about your project <span className="text-brand">*</span>
        </label>
        <textarea id="contact-message" name="message" required rows={5} value={form.message} onChange={handleChange}
          placeholder="Describe what you're trying to build, your goals, and any relevant details..."
          className="input-apple resize-none" />
      </div>

      <button
        type="submit"
        id="contact-submit"
        disabled={status === 'loading'}
        className="btn-apple-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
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
