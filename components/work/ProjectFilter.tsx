'use client'

import React from 'react'

interface ProjectFilterProps {
  categories: string[]
  activeCategory: string
  onSelectCategory: (category: string) => void
}

export default function ProjectFilter({
  categories,
  activeCategory,
  onSelectCategory,
}: ProjectFilterProps) {
  return (
    <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-12">
      {categories.map((category) => {
        const isActive = activeCategory === category
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-[#1e1e1e] text-white shadow-md shadow-black/10 border border-black'
                : 'bg-[#f5f5f7] text-zinc-600 hover:text-[#1e1e1e] hover:bg-zinc-200/80 border border-black/5'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
