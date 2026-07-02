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
      <section className="relative pt-36 pb-4 overflow-hidden bg-white">
        <div className="absolute top-0 left-0 right-0 h-80 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(61,190,108,0.05) 0%, transparent 100%)' }} />
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="eyebrow mb-5">Contact Us</div>
            <h1 className="headline-xl text-apple-black mb-4">
              Let&apos;s start a{' '}
              <span className="gradient-text">conversation</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Two column layout */}
      <section id="contact-section" className="py-20 bg-apple-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Info */}
            <AnimatedSection direction="left">
              <ContactInfo />
            </AnimatedSection>

            {/* Right: Form */}
            <AnimatedSection direction="right" delay={100}>
              <div className="bg-white rounded-apple-2xl shadow-apple-lg border border-apple-border-subtle p-8 md:p-10">
                <div className="mb-7">
                  <h2 className="text-2xl font-bold text-apple-black mb-1.5">Start a project</h2>
                  <p className="text-sm text-apple-gray">Fill in the form and we&apos;ll respond within 24 hours.</p>
                </div>
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}
