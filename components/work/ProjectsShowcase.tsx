'use client'

import React, { useState, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, ExternalLink, Trophy, Star } from 'lucide-react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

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
  rating?: number      // e.g. 4.5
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
    rating: 4.8,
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
    rating: 4.9,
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
    rating: 4.7,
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

/* ─── Star Rating ──────────────────────────────────────────────── */
function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full
        const isHalf = !filled && half && i === full
        return (
          <Star
            key={i}
            className="w-3 h-3"
            style={{
              fill: filled || isHalf ? '#f5b942' : 'transparent',
              color: filled || isHalf ? '#f5b942' : 'rgba(255,255,255,0.3)',
              clipPath: isHalf ? 'inset(0 50% 0 0)' : undefined,
            }}
          />
        )
      })}
    </span>
  )
}

/* ─── Single Project Card ──────────────────────────────────────── */
interface ProjectCardProps {
  project: Project
  index: number
  idPrefix: string
}

function ProjectCard({ project, index, idPrefix }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{
        duration: 0.65,
        delay: (index % 4) * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative flex flex-col rounded-[24px] overflow-hidden"
      style={{ background: '#1a1f1a' }}
    >
      {/* ── Image ── */}
      <div className="relative h-[220px] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Gradient overlay — blends image into dark card body */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(20,28,20,0.95) 0%, rgba(20,28,20,0.3) 55%, transparent 100%)',
          }}
        />

        {/* Category pill — top left */}
        <span
          className="absolute top-3 left-3 text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider z-10"
          style={{
            backgroundColor: 'rgba(20,28,20,0.65)',
            color: '#3dbe6c',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(61,190,108,0.25)',
          }}
        >
          {project.category}
        </span>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col gap-3 px-5 pb-5 pt-3 flex-1">
        {/* Title */}
        <h3
          className="text-[1.15rem] font-semibold leading-tight"
          style={{ color: '#f5f5f0', letterSpacing: '-0.02em' }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          className="text-[0.8125rem] leading-relaxed line-clamp-3"
          style={{ color: 'rgba(255,255,255,0.55)' }}
        >
          {project.description}
        </p>

        {/* Badges row */}
        <div className="flex flex-wrap gap-2 mt-auto pt-1">
          {project.rating && (
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: 'rgba(255,255,255,0.10)',
                color: 'rgba(255,255,255,0.80)',
              }}
            >
              <span style={{ color: '#fff', fontWeight: 600 }}>{project.rating}</span>
              <StarRating rating={project.rating} />
            </span>
          )}
          {project.badge && (
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: 'rgba(255,255,255,0.10)',
                color: 'rgba(255,255,255,0.80)',
              }}
            >
              <Trophy className="w-3 h-3" />
              {project.badge}
            </span>
          )}
        </div>

        {/* CTA Button */}
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            id={`${idPrefix}-card-link-${index}`}
            className="w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] mt-1"
            style={{ backgroundColor: '#ffffff', color: '#1a1f1a' }}
          >
            Visit Website
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <Link
            href="/contact"
            id={`${idPrefix}-card-contact-${index}`}
            className="w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.98] mt-1"
            style={{ backgroundColor: '#ffffff', color: '#1a1f1a' }}
          >
            Inquire Project
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </motion.div>
  )
}

/* ─── Main Showcase ────────────────────────────────────────────── */
interface ProjectsShowcaseProps {
  limit?: number
  idPrefix?: string
}

export default function ProjectsShowcase({
  limit,
  idPrefix = 'showcase',
}: ProjectsShowcaseProps) {
  const [showAll, setShowAll] = useState(false)
  const displayProjects = limit ? projectsData.slice(0, limit) : projectsData

  const INITIAL_COUNT = 4
  const visibleProjects = showAll ? displayProjects : displayProjects.slice(0, INITIAL_COUNT)
  const hasMore = displayProjects.length > INITIAL_COUNT

  return (
    <div className="w-full">
      {/* ── Card Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleProjects.map((project, idx) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={idx}
            idPrefix={idPrefix}
          />
        ))}
      </div>

      {/* ── Show More / Less ── */}
      {hasMore && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="btn-apple-ghost"
          >
            {showAll ? 'Show Less' : `View All Projects (${displayProjects.length})`}
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300"
              style={{ transform: showAll ? 'rotate(90deg)' : 'none' }}
            />
          </button>
        </div>
      )}
    </div>
  )
}