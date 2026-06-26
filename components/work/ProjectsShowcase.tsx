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
  badge?: string       // e.g. 'Guest Favorite'
  nights?: number      // e.g. 3
}

export const projectsData: Project[] = [
  {
    title: 'KitCulture',
    description: 'An online jersey selling platform powered by Essentials & Co. featuring an attractive design and full mobile responsiveness.',
    category: 'E-Commerce',
    accent: '#3dbe6c',
    accentLight: '#e8f8ee',
    image: '/kitculture.jpeg',
    mockupType: 'browser',
    link: 'https://kitculture.lk',
  },
  {
    title: 'Gem Town',
    description: 'A premium gemstone e-commerce showcase for a Sri Lankan gem enterprise with showroom branches in Thailand.',
    category: 'E-Commerce',
    accent: '#3dbe6c',
    accentLight: '#eff6ff',
    image: '/gemtown.jpeg',
    mockupType: 'browser',
    link: 'https://gemtown.lk',
    badge: 'Client Favorite',
  },
  {
    title: 'Maza Gems',
    description: 'A luxury e-commerce website for Maza Gems and Jewellery, displaying and selling fine gemstones and jewellery items.',
    category: 'E-Commerce',
    accent: '#3dbe6c',
    accentLight: '#f5f3ff',
    image: '/mazagems.jpeg',
    mockupType: 'browser',
    link: 'https://mazagems.com',
  },
  {
    title: 'MN Collections',
    description: 'A comprehensive, enterprise-level ERP administration system designed for retail clothing store management.',
    category: 'ERP System',
    accent: '#3dbe6c',
    accentLight: '#fdf2f8',
    image: '/mn-collection-erp.jpeg',
    mockupType: 'browser',
    badge: 'Enterprise',
  },
  {
    title: 'Maza Gem Lab',
    description: 'A specialized laboratory website for gemstone certificate creation and secure QR-code report verification.',
    category: 'Lab Portal',
    accent: '#3dbe6c',
    accentLight: '#f0fdfa',
    image: '/mazagemlab.jpeg',
    mockupType: 'browser',
    link: 'https://mazagemlab.com',
  },
  {
    title: 'Gem Town Administration',
    description: 'The internal administration portal and system to manage, monitor, and coordinate the Gem Town online store.',
    category: 'Admin Portal',
    accent: '#3dbe6c',
    accentLight: '#fff7ed',
    image: '/gemtown-admin.jpeg',
    mockupType: 'browser',
    badge: 'Internal Tool',
  },
  {
    title: 'M Classic Shoes',
    description: 'An advanced enterprise planning ERP system built specifically for shoe manufacturing factories and assembly lines.',
    category: 'ERP System',
    accent: '#3dbe6c',
    accentLight: '#eef2ff',
    image: '/m-classic-shoes-erp.jpeg',
    mockupType: 'browser',
    badge: 'Enterprise',
  },
  {
    title: 'Maza Gems Administration',
    description: 'A secure admin portal and management dashboard built to control the Maza Gems e-commerce storefront.',
    category: 'Admin Portal',
    accent: '#3dbe6c',
    accentLight: '#ecfdf5',
    image: '/mazagems-admin.jpeg',
    mockupType: 'browser',
    badge: 'Internal Tool',
  },
]

interface ProjectsShowcaseProps {
  limit?: number
  idPrefix?: string
}

export default function ProjectsShowcase({
  limit,
  idPrefix = 'showcase',
}: ProjectsShowcaseProps) {
  const displayProjects = limit ? projectsData.slice(0, limit) : projectsData
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [direction, setDirection] = useState(0) // -1 for prev, 1 for next

  useEffect(() => {
    if (isHovered) return
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % displayProjects.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isHovered, displayProjects.length])

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % displayProjects.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + displayProjects.length) % displayProjects.length)
  }

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  const project = displayProjects[currentIndex]

  // Animation variants for Apple-style slide+fade transitions
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  }

  return (
    <div 
      className="w-full relative select-none px-4 md:px-14"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Carousel Outer Container ── */}
      <div 
        className="relative overflow-hidden w-full min-h-[500px] md:min-h-[460px] rounded-[28px] shadow-lg flex flex-col md:flex-row items-stretch"
        style={{ 
          background: '#ffffff', 
          border: '1px solid rgba(0, 0, 0, 0.08)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)'
        }}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 }
            }}
            className="w-full flex flex-col md:flex-row items-stretch"
          >
            {/* Left Content Column */}
            <div className="w-full md:w-[45%] flex flex-col justify-between p-8 md:p-12 z-10">
              <div>
                {/* Category & Badge */}
                <div className="flex flex-wrap gap-2 items-center mb-6">
                  <span
                    className="text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider"
                    style={{
                      backgroundColor: 'rgba(61,190,108,0.1)',
                      color: '#2fa85a',
                      border: '1px solid rgba(61,190,108,0.2)',
                    }}
                  >
                    {project.category}
                  </span>
                  {project.badge && (
                    <span
                      className="inline-flex items-center gap-1 text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider"
                      style={{
                        backgroundColor: 'rgba(0,0,0,0.04)',
                        color: '#1d1d1f',
                        border: '1px solid rgba(0,0,0,0.08)',
                      }}
                    >
                      <Trophy className="w-3 h-3 text-[#2fa85a]" />
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#1d1d1f] mb-4 leading-tight">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-sm md:text-base text-[#6e6e73] leading-relaxed mb-8 max-w-md">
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
                    className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 bg-[#1d1d1f] text-[#ffffff] hover:bg-[#3a3a3c] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Visit Website
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    id={`${idPrefix}-card-contact-${currentIndex}`}
                    className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 bg-[#1d1d1f] text-[#ffffff] hover:bg-[#3a3a3c] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Inquire Project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

            {/* Right Mockup/Image Column */}
            <div className="w-full md:w-[55%] relative overflow-hidden bg-[#f5f5f7] flex items-center justify-center p-6 md:p-10 border-t md:border-t-0 md:border-l border-black/5">
              {/* Apple browser mockup casing (Safari light mode) */}
              <div className="relative w-full max-w-lg rounded-xl overflow-hidden shadow-2xl bg-[#ffffff] border border-gray-200 aspect-[16/10]">
                {/* Browser top header */}
                <div className="flex items-center gap-1.5 px-4 py-3 bg-[#f0f0f2] border-b border-gray-200/80">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  {/* Address bar */}
                  <div className="ml-4 flex-1 max-w-[200px] md:max-w-[300px] h-5 rounded-md bg-[#ffffff] border border-gray-200 flex items-center justify-center text-[10px] text-gray-400 font-medium">
                    {project.link ? project.link.replace('https://', '') : `${project.title.toLowerCase().replace(/\s+/g, '')}.evliq.com`}
                  </div>
                </div>
                {/* Image */}
                <div className="relative w-full h-[calc(100%-44px)] overflow-hidden bg-[#ffffff]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.05) 0%, transparent 60%)',
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Left / Right Navigation Chevrons (Positioned outside the card container) ── */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
        <button
          onClick={handlePrev}
          className="w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] transition-all border border-gray-200/80 shadow-md active:scale-90"
          aria-label="Previous Project"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-0 z-20">
        <button
          onClick={handleNext}
          className="w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] transition-all border border-gray-200/80 shadow-md active:scale-90"
          aria-label="Next Project"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* ── Bottom Navigation Dots with Progress Visual ── */}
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
                    ? 'w-8 bg-[#3dbe6c]' 
                    : 'w-2 bg-gray-300 dark:bg-neutral-700 hover:bg-gray-400 dark:hover:bg-neutral-600'
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}