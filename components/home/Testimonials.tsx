'use client'

import React from 'react'
import { Quote } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const testimonials = [
  {
    name: 'Akmal Rasheed',
    title: 'CTO, FinFlow Technologies',
    quote: 'Evliq Labs transformed our vision into a stunning, high-performance banking dashboard. Their technical depth and attention to detail is unmatched.',
    initials: 'AR',
    color: '#22c55e',
  },
  {
    name: 'Priya Wickramasinghe',
    title: 'Founder, MedConnect',
    quote: 'Working with Evliq Labs was a game-changer. They delivered our healthcare app on time, with pixel-perfect UI and rock-solid performance.',
    initials: 'PW',
    color: '#22c55e',
  },
  {
    name: 'Dilshan Perera',
    title: 'CEO, ShopSmart Lanka',
    quote: 'The AI recommendation engine they built increased our conversion rate by 34% in the first month. Absolutely exceptional work from start to finish.',
    initials: 'DP',
    color: '#22c55e',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-[#18181a]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Client Love"
            title="What our clients"
            titleHighlight="say about us"
            description="We measure success by the impact we create for the people and businesses we work with."
          />
        </AnimatedSection>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="bg-[#252528] rounded-apple-2xl shadow-xl p-8 border border-white/10 relative overflow-hidden h-full flex flex-col justify-between">
                {/* Color accent top */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-apple-2xl"
                  style={{ backgroundColor: testimonial.color }}
                />

                <div>
                  {/* Quote icon */}
                  <Quote className="w-8 h-8 text-brand/40 mb-4" />

                  {/* Quote */}
                  <blockquote className="text-lg font-medium text-white leading-relaxed mb-6" style={{ fontStyle: 'italic' }}>
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                  <Avatar className="ring-2 ring-white/10 size-12">
                    <AvatarFallback className="text-white font-semibold" style={{ backgroundColor: testimonial.color }}>
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                    <div className="text-xs text-zinc-400">{testimonial.title}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
