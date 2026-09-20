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
    quote: 'Evliq Labs transformed our vision into a high-performance banking dashboard. Their technical depth and attention to detail is unmatched.',
    initials: 'AR',
  },
  {
    name: 'Priya Wickramasinghe',
    title: 'Founder, MedConnect',
    quote: 'Working with Evliq Labs was a game-changer. They delivered our healthcare app on time, with pixel-perfect UI and rock-solid performance.',
    initials: 'PW',
  },
  {
    name: 'Dilshan Perera',
    title: 'CEO, ShopSmart Lanka',
    quote: 'The AI recommendation engine they built increased our conversion rate by 34% in the first month. Exceptional work from start to finish.',
    initials: 'DP',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-[#f5f5f7]">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Client Love"
            title="What our clients"
            titleHighlight="say about us"
            description="We measure success by the impact we create for the businesses we partner with, worldwide."
          />
        </AnimatedSection>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="group bg-white rounded-apple-xl p-8 border border-black/5 shadow-md relative overflow-hidden h-full flex flex-col justify-between hover:border-emerald-500/25 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                {/* Accent top line — emerald gradient */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-apple-xl"
                  style={{ background: 'linear-gradient(90deg, var(--accent-1), var(--accent-2))' }}
                />

                <div>
                  {/* Quote icon */}
                  <Quote
                    className="w-7 h-7 mb-4 text-emerald-500/25 transition-colors duration-300 group-hover:text-emerald-500"
                    fill="currentColor"
                    strokeWidth={0}
                  />

                  {/* Quote — no italics, cleaner and more editorial */}
                  <blockquote className="text-base font-medium text-[#1e1e1e] leading-relaxed mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-black/5">
                  <Avatar className="ring-2 ring-emerald-500/10 size-11">
                    <AvatarFallback
                      className="text-white font-semibold text-xs"
                      style={{ background: 'linear-gradient(135deg, var(--accent-1) 0%, var(--accent-2) 100%)' }}
                    >
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold text-[#1e1e1e] text-sm">{testimonial.name}</div>
                    <div className="text-xs text-zinc-500 font-medium">{testimonial.title}</div>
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