'use client'

import React, { useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Akmal Rasheed',
    title: 'CTO, FinFlow Technologies',
    quote: 'Evliq Labs transformed our vision into a stunning, high-performance banking dashboard. Their technical depth and attention to detail is unmatched.',
    rating: 5,
    initials: 'AR',
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    name: 'Priya Wickramasinghe',
    title: 'Founder, MedConnect',
    quote: 'Working with Evliq Labs was a game-changer. They delivered our healthcare app on time, with pixel-perfect UI and rock-solid performance.',
    rating: 5,
    initials: 'PW',
    color: '#8b5cf6',
    bg: '#f5f3ff',
  },
  {
    name: 'Dilshan Perera',
    title: 'CEO, ShopSmart Lanka',
    quote: 'The AI recommendation engine they built increased our conversion rate by 34% in the first month. Absolutely exceptional work from start to finish.',
    rating: 5,
    initials: 'DP',
    color: '#3dbe6c',
    bg: '#e8f8ee',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section id="testimonials" className="section-padding section-alt">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Client Love"
            title="What our clients"
            titleHighlight="say about us"
            description="We measure success by the impact we create for the people and businesses we work with."
          />
        </AnimatedSection>

        <AnimatedSection delay={150} className="mt-14 max-w-2xl mx-auto">
          <div className="bg-white rounded-apple-2xl shadow-apple-lg p-10 md:p-14 border border-apple-border-subtle relative overflow-hidden">
            {/* Color accent top */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-apple-2xl transition-all duration-500"
              style={{ backgroundColor: t.color }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl font-medium text-apple-black leading-relaxed mb-8" style={{ fontStyle: 'italic' }}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-apple-black">{t.name}</div>
                    <div className="text-sm text-apple-gray">{t.title}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav */}
          <div className="flex items-center justify-center gap-4 mt-7">
            <button
              onClick={() => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)}
              id="testimonial-prev"
              className="w-10 h-10 rounded-full bg-white border border-apple-border shadow-apple-sm flex items-center justify-center text-apple-gray hover:text-apple-black transition-all"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  id={`testimonial-dot-${i}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === active ? '24px' : '8px',
                    height: '8px',
                    backgroundColor: i === active ? testimonials[i].color : '#d2d2d7',
                  }}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setActive((a) => (a + 1) % testimonials.length)}
              id="testimonial-next"
              className="w-10 h-10 rounded-full bg-white border border-apple-border shadow-apple-sm flex items-center justify-center text-apple-gray hover:text-apple-black transition-all"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
