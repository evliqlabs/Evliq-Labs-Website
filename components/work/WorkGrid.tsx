'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projectsData } from '@/lib/projectsData'
import ProjectFilter from './ProjectFilter'
import ProjectCard from './ProjectCard'

export default function WorkGrid() {
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const categories = useMemo(() => {
    const set = new Set<string>()
    projectsData.forEach((p) => set.add(p.category))
    return ['All', ...Array.from(set)]
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projectsData
    return projectsData.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <section className="py-12 md:py-16 bg-white min-h-[600px]">
      <div className="container-custom">
        {/* Category Filter */}
        <ProjectFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Project Showcase Grid - 1 Project Per Row */}
        <motion.div layout className="flex flex-col gap-10 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.slug || project.title}
                project={project}
                index={idx}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-zinc-50 rounded-3xl border border-dashed border-zinc-200">
            <p className="text-zinc-500 font-medium">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
