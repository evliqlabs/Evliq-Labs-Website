import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'
import AnimatedSection from '@/components/ui/AnimatedSection'

export const metadata: Metadata = {
  title: 'Contact',
  description: "Get in touch with Evliq Labs. Tell us about your project and we'll get back to you within 24 hours.",
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-4 overflow-hidden bg-[#1e1e1e]">
        <div className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(34,197,94,0.1) 0%, transparent 100%)' }} />
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="eyebrow mb-5">Contact Us</div>
            <h1 className="headline-xl text-white mb-4">
              Let&apos;s start a{' '}
              <span className="gradient-text">conversation</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Two column layout */}
      <section id="contact-section" className="py-20 bg-[#18181a]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Info */}
            <AnimatedSection direction="left">
              <ContactInfo />
            </AnimatedSection>

            {/* Right: Form */}
            <AnimatedSection direction="right" delay={100}>
              <div className="bg-[#252528] rounded-apple-2xl shadow-2xl border border-white/10 p-8 md:p-10">
                <div className="mb-7">
                  <h2 className="text-2xl font-bold text-white mb-1.5">Start a project</h2>
                  <p className="text-sm text-zinc-400">Fill in the form and we&apos;ll respond within 24 hours.</p>
                </div>
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
<<<<<<< HEAD
=======

      {/* Location strip */}
      <section className="py-12 bg-[#1e1e1e] border-t border-white/10">
        <div className="container-custom">
          <div className="rounded-apple-2xl bg-[#252528] border border-white/10 overflow-hidden relative h-44 flex items-center justify-center">
            {/* Dot grid */}
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }} />
            <div className="relative flex flex-col items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-brand shadow-brand" style={{ boxShadow: '0 0 0 6px rgba(34,197,94,0.2)' }} />
              <div className="text-sm text-zinc-300 font-medium">Colombo, Sri Lanka 🇱🇰</div>
            </div>
          </div>
        </div>
      </section>
>>>>>>> 3188075 (website updates)
    </>
  )
}
