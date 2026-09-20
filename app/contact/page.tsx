import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { MapPin } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'

export const metadata: Metadata = {
  title: 'Contact Us — Start Your Project | Evliq Labs',
  description:
    'Contact Evliq Labs\' engineering team in Chicago, USA and Sri Lanka. Get a response within 24 hours to discuss your web, mobile, or AI project.',
  alternates: {
    canonical: 'https://evliqlabs.com/contact',
  },
  openGraph: {
    title: 'Contact Us — Start Your Project | Evliq Labs',
    description: 'Connect with Evliq Labs in Chicago, USA and Sri Lanka. Let us turn your vision into a world-class digital product.',
    url: 'https://evliqlabs.com/contact',
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-4 overflow-hidden bg-[#ffffff]">
        <div className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(34, 197, 46, 0.15) 0%, transparent 100%)' }} />
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="eyebrow mb-5">Contact Us</div>
            <h1 className="headline-xl text-[#1e1e1e] mb-4">
              Let&apos;s start a <span className="gradient-text">conversation</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Two column layout */}
      <section id="contact-section" className="py-20 bg-[#f5f5f7]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Info */}
            <AnimatedSection direction="left">
              <ContactInfo />
            </AnimatedSection>

            {/* Right: Form */}
            <AnimatedSection direction="right" delay={100}>
              <div className="bg-white rounded-apple-2xl shadow-xl border border-black/5 p-8 md:p-10">
                <div className="mb-7">
                  <h2 className="text-2xl font-bold text-[#1e1e1e] mb-1.5">Start a project</h2>
                  <p className="text-sm text-zinc-600">Fill in the form and we&apos;ll respond within 24 hours.</p>
                </div>
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Location strip */}
      <section className="py-14 bg-[#ffffff] border-t border-zinc-200">
        <div className="container-custom">
          <div className="rounded-apple-2xl bg-[#f5f5f7] border border-black/5 p-8 md:p-10 relative overflow-hidden">
            {/* Dot grid */}
            <div className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(rgba(0,0,0,0.3) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }} />

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* USA */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#1e1e1e] flex items-center justify-center flex-shrink-0 text-white shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">USA Office 🇺🇸</div>
                  <div className="text-sm font-bold text-[#1e1e1e] mb-1">2737 W Arthur Ave, Chicago, IL 60645</div>
                  <a href="https://wa.me/19542038226" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22c52e] hover:underline">
                    <FaWhatsapp className="w-3.5 h-3.5" /> +1 (954) 203-8226
                  </a>
                </div>
              </div>

              {/* Sri Lanka */}
              <div className="flex items-start gap-4 md:border-l md:border-black/10 md:pl-8">
                <div className="w-10 h-10 rounded-xl bg-[#1e1e1e] flex items-center justify-center flex-shrink-0 text-white shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Sri Lanka Office 🇱🇰</div>
                  <div className="text-sm font-bold text-[#1e1e1e] mb-1">Beruwala, Sri Lanka</div>
                  <a href="https://wa.me/94757303823" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22c52e] hover:underline">
                    <FaWhatsapp className="w-3.5 h-3.5" /> +94 75 730 3823
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
