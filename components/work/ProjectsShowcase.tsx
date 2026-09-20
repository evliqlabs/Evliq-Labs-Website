'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink, Trophy, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { Project, projectsData } from '@/lib/projectsData'
export type { Project }
export { projectsData }

interface ProjectsShowcaseProps {
  limit?: number
  idPrefix?: string
}

export default function ProjectsShowcase({ limit, idPrefix = 'showcase' }: ProjectsShowcaseProps) {
  const displayProjects = limit ? projectsData.slice(0, limit) : projectsData
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % displayProjects.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [displayProjects.length])

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % displayProjects.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + displayProjects.length) % displayProjects.length)
  }

  const handleDotClick = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1)
    setCurrentIndex(idx)
  }

  const project = displayProjects[currentIndex]

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    }),
  }

  return (
    <div className="relative w-full py-4">
      {/* ── Outer Card Wrapper ── */}
      <div className="relative overflow-hidden rounded-apple-2xl bg-[#1e1e1e] border border-black/10 shadow-2xl min-h-[500px] md:min-h-[460px]">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full flex flex-col md:flex-row items-stretch"
          >
            {/* Left Content Column */}
            <div className="w-full md:w-[45%] p-8 md:p-12 lg:p-14 flex flex-col justify-between z-10 text-white">
              <div>
                {/* Category & Badge */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span
                    className="inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-500/30"
                  >
                    {project.category}
                  </span>
                    {project.badge && (
                      <span
                        className="inline-flex items-center gap-1 text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20"
                      >
                        <Trophy className="w-3 h-3 text-emerald-400" />
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-sm md:text-base text-zinc-400 leading-relaxed mb-8 max-w-md">
                    {project.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-auto">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={`${idPrefix}-card-link-${currentIndex}`}
                      className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/25"
                    >
                      Visit Website
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href="/contact"
                      id={`${idPrefix}-card-contact-${currentIndex}`}
                      className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/25"
                    >
                      Inquire Project
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                )}
              </div>
            </div>

            {/* Right Mockup/Image Column */}
            <div className="w-full md:w-[55%] relative overflow-hidden bg-[#18181a] flex items-center justify-center p-6 md:p-10 border-t md:border-t-0 md:border-l border-white/10">
              {/* Apple browser mockup casing */}
              <div className="relative w-full max-w-lg rounded-xl overflow-hidden shadow-2xl bg-[#252528] border border-white/10 aspect-[16/10]">
                {/* Browser top header */}
                <div className="flex items-center gap-1.5 px-4 py-3 bg-[#1f1f22] border-b border-white/10">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  {/* Address bar */}
                  <div className="ml-4 flex-1 max-w-[200px] md:max-w-[300px] h-5 rounded-md bg-[#18181a] border border-white/10 flex items-center justify-center text-[10px] text-zinc-400 font-medium">
                    {project.link ? project.link.replace('https://', '') : `${project.title.toLowerCase().replace(/\s+/g, '')}.evliq.com`}
                  </div>
                </div>
                {/* Image */}
                <div className="relative w-full h-[calc(100%-44px)] overflow-hidden bg-[#18181a]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)',
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Left / Right Navigation Chevrons ── */}
      <div className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-4 z-20">
        <button
          onClick={handlePrev}
          className="w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center bg-white text-[#1e1e1e] hover:bg-zinc-100 transition-all border border-black/10 shadow-xl active:scale-90"
          aria-label="Previous Project"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-4 z-20">
        <button
          onClick={handleNext}
          className="w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center bg-white text-[#1e1e1e] hover:bg-zinc-100 transition-all border border-black/10 shadow-xl active:scale-90"
          aria-label="Next Project"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* ── Bottom Navigation Dots ── */}
      <div className="flex justify-center items-center gap-2.5 mt-6 z-20">
        {displayProjects.map((proj, idx) => {
          const isActive = idx === currentIndex
          return (
            <button
              key={proj.title}
              onClick={() => handleDotClick(idx)}
              className="group relative focus:outline-none p-1"
              aria-label={`Go to slide ${idx + 1}`}
            >
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'w-8 bg-emerald-500 shadow-sm shadow-emerald-500/50' 
                    : 'w-2 bg-zinc-300 hover:bg-emerald-400'
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}