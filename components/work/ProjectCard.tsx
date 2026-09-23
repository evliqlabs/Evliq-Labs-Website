'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink, ArrowRight, Trophy, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { Project } from '@/lib/projectsData'

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const isFeatureCard = index % 3 === 0

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group relative bg-[#1e1e1e] rounded-apple-2xl overflow-hidden border border-black/10 shadow-xl flex flex-col ${
        isFeatureCard ? 'lg:col-span-2 lg:flex-row' : 'col-span-1'
      }`}
    >
      {/* Visual Image Container / Mockup */}
      <div
        className={`relative overflow-hidden bg-[#18181a] p-5 sm:p-7 border-b lg:border-b-0 border-white/10 flex items-center justify-center ${
          isFeatureCard ? 'w-full lg:w-[58%]' : 'w-full aspect-[16/10]'
        }`}
      >
        {/* Apple Browser Casing */}
        <div className="relative w-full rounded-xl overflow-hidden shadow-2xl bg-[#252528] border border-white/10 aspect-[16/10]">
          {/* Header Bar */}
          <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#1f1f22] border-b border-white/10">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <div className="ml-3 flex-1 max-w-[180px] sm:max-w-[240px] h-4.5 rounded-md bg-[#18181a] border border-white/10 flex items-center justify-center text-[10px] text-zinc-400 font-medium truncate px-2">
              {project.link
                ? project.link.replace('https://', '')
                : `${project.slug}.evliqlabs.com`}
            </div>
          </div>
          {/* Screenshot Image */}
          <div className="relative w-full h-[calc(100%-37px)] overflow-hidden bg-[#18181a]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Content Side */}
      <div
        className={`p-6 sm:p-8 flex flex-col justify-between text-white ${
          isFeatureCard ? 'w-full lg:w-[42%]' : 'w-full flex-1'
        }`}
      >
        <div>
          {/* Category & Badge Row */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-500/30">
              {project.category}
            </span>
            {project.badge && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20">
                <Trophy className="w-3 h-3 text-emerald-400" />
                {project.badge}
              </span>
            )}
            {project.status && !project.badge && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider text-zinc-300 bg-white/10 border border-white/15">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                {project.status}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3 group-hover:text-emerald-400 transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tech Stack Pills */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="mb-6">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 block mb-2">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-300 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          {project.client && (
            <span className="text-[11px] text-zinc-500 font-medium truncate max-w-[140px]">
              Client: <span className="text-zinc-300">{project.client}</span>
            </span>
          )}

          <div className="ml-auto">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/25"
              >
                Visit Website
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 bg-white/10 border border-white/20 text-white hover:bg-emerald-500 hover:border-emerald-500 hover:scale-[1.02] active:scale-[0.98]"
              >
                Inquire System
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
