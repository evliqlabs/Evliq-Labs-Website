'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, ExternalLink, Trophy, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export interface Project {
  title: string
  description: string
  category: string
  accent: string
  accentLight: string
  image: string
  mockupType: 'browser' | 'phone'
  link?: string
  badge?: string
  nights?: number
}

export const projectsData: Project[] = [
  {
    title: 'KitCulture',
    description: 'An online jersey selling platform powered by Essentials & Co. featuring an attractive design and full mobile responsiveness.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/kitculture.jpeg',
    mockupType: 'browser',
    link: 'https://kitculture.lk',
  },
  {
    title: 'Gem Town',
    description: 'A premium gemstone e-commerce showcase for a Sri Lankan gem enterprise with showroom branches in Thailand.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/gemtown.jpeg',
    mockupType: 'browser',
    link: 'https://gemtown.lk',
    badge: 'Client Favorite',
  },
  {
    title: 'Maza Gems',
    description: 'A luxury e-commerce website for Maza Gems and Jewellery, displaying and selling fine gemstones and jewellery items.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mazagems.jpeg',
    mockupType: 'browser',
    link: 'https://mazagems.com',
  },
  {
    title: 'MN Collections',
    description: 'A comprehensive, enterprise-level ERP administration system designed for retail clothing store management.',
    category: 'ERP System',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mn-collection-erp.jpeg',
    mockupType: 'browser',
    badge: 'Enterprise',
  },
  {
    title: 'Maza Gem Lab',
    description: 'A specialized laboratory website for gemstone certificate creation and secure QR-code report verification.',
    category: 'Lab Portal',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mazagemlab.jpeg',
    mockupType: 'browser',
    link: 'https://mazagemlab.com',
  },
  {
    title: 'Gem Town Administration',
    description: 'The internal administration portal and system to manage, monitor, and coordinate the Gem Town online store.',
    category: 'Admin Portal',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/gemtown-admin.jpeg',
    mockupType: 'browser',
    badge: 'Internal Tool',
  },
  {
    title: 'M Classic Shoes',
    description: 'An advanced enterprise planning ERP system built specifically for shoe manufacturing factories and assembly lines.',
    category: 'ERP System',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/m-classic-shoes-erp.jpeg',
    mockupType: 'browser',
    badge: 'Enterprise',
  },
  {
    title: 'Maza Gems Administration',
    description: 'A secure admin portal and management dashboard built to control the Maza Gems e-commerce storefront.',
    category: 'Admin Portal',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mazagems-admin.jpeg',
    mockupType: 'browser',
  },
]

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
                    className="inline-block text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider text-white"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.12)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  >
                    {project.category}
                  </span>
                  {project.badge && (
                    <span
                      className="inline-flex items-center gap-1 text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider text-zinc-300"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <Trophy className="w-3 h-3 text-zinc-300" />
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
                    className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 bg-white text-[#1e1e1e] hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Visit Website
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    id={`${idPrefix}-card-contact-${currentIndex}`}
                    className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 bg-white text-[#1e1e1e] hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98]"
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
                  <img
                    src={project.image}
                    alt={project.title}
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
                    ? 'w-8 bg-[#1e1e1e]' 
                    : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}