'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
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
  },
  {
    title: 'M Classic Shoes',
    description: 'An advanced enterprise planning ERP system built specifically for shoe manufacturing factories and assembly lines.',
    category: 'ERP System',
    accent: '#3dbe6c',
    accentLight: '#eef2ff',
    image: '/m-classic-shoes-erp.jpeg',
    mockupType: 'browser',
  },
  {
    title: 'Maza Gems Administration',
    description: 'A secure admin portal and management dashboard built to control the Maza Gems e-commerce storefront.',
    category: 'Admin Portal',
    accent: '#3dbe6c',
    accentLight: '#ecfdf5',
    image: '/mazagems-admin.jpeg',
    mockupType: 'browser',
  },
]

interface ProjectsShowcaseProps {
  limit?: number
  idPrefix?: string
}

export default function ProjectsShowcase({ limit, idPrefix = 'showcase' }: ProjectsShowcaseProps) {
  const [active, setActive] = useState(0)
  const displayProjects = limit ? projectsData.slice(0, limit) : projectsData
  const project = displayProjects[active]

  return (
    <div className="w-full">
      {/* Main Showcase Card */}
      <div className="bg-white rounded-apple-2xl shadow-apple-lg border border-apple-border-subtle relative overflow-hidden min-h-[480px] flex flex-col lg:flex-row">
        {/* Color accent top */}
        <div
          className="absolute top-0 left-0 right-0 h-1 z-20 transition-all duration-500"
          style={{ backgroundColor: project.accent }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col lg:flex-row w-full"
          >
            {/* Visual Mockup Column */}
            <div
              className="w-full lg:w-1/2 min-h-[320px] lg:min-h-full flex items-center justify-center p-8 relative overflow-hidden transition-all duration-500"
              style={{ background: project.accentLight }}
            >
              {/* Subtle Background Pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Browser Mockup */}
              <div className="w-full max-w-[420px] rounded-xl bg-white shadow-apple-lg flex flex-col overflow-hidden border border-apple-border-subtle relative z-10 transition-transform duration-500 hover:scale-102">
                <div className="h-6 border-b border-apple-border-subtle bg-apple-white flex items-center px-3 gap-1">
                  {['#fc5c57', '#febc2e', '#28c840'].map((color, idx) => (
                    <div key={idx} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                  ))}
                  <div className="flex-grow flex justify-center">
                    <div className="w-32 h-3 bg-apple-border/30 rounded-full" />
                  </div>
                </div>
                <div className="h-44 sm:h-60 relative overflow-hidden bg-apple-white">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Details Column */}
            <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
              <div className="mb-4">
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse"
                  style={{ color: project.accent, backgroundColor: project.accentLight }}
                >
                  {project.category}
                </span>
              </div>

              <h3 className="headline-md text-apple-black mb-4 font-bold">
                {project.title}
              </h3>

              <p className="subheadline text-apple-gray mb-8 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-4">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-apple-brand gap-2"
                    style={{
                      backgroundColor: project.accent,
                      boxShadow: `0 4px 20px ${project.accent}30`
                    }}
                    id={`${idPrefix}-link-${active}`}
                  >
                    Visit Website
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="btn-apple-primary gap-2"
                    style={{
                      backgroundColor: '#1d1d1f',
                      color: '#ffffff',
                    }}
                    id={`${idPrefix}-contact-${active}`}
                  >
                    Inquire Project
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Carousel Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
        <button
          onClick={() => setActive((a) => (a - 1 + displayProjects.length) % displayProjects.length)}
          id={`${idPrefix}-prev`}
          className="w-10 h-10 rounded-full bg-white border border-apple-border shadow-apple-sm flex items-center justify-center text-apple-gray hover:text-apple-black transition-all hover:scale-105"
          aria-label="Previous Project"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex flex-wrap gap-2 justify-center max-w-[280px] sm:max-w-md">
          {displayProjects.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              id={`${idPrefix}-dot-${idx}`}
              className="transition-all duration-300 rounded-full my-1"
              style={{
                width: idx === active ? '24px' : '8px',
                height: '8px',
                backgroundColor: idx === active ? p.accent : '#d2d2d7',
              }}
              aria-label={`Project ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setActive((a) => (a + 1) % displayProjects.length)}
          id={`${idPrefix}-next`}
          className="w-10 h-10 rounded-full bg-white border border-apple-border shadow-apple-sm flex items-center justify-center text-apple-gray hover:text-apple-black transition-all hover:scale-105"
          aria-label="Next Project"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
