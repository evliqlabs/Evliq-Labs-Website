import React from 'react'
import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  onClick?: () => void
}

const paddingClasses = {
  none: '',
  sm: 'p-5',
  md: 'p-7',
  lg: 'p-9',
}

export default function Card({ children, className, hover = true, padding = 'md', onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'bg-[#252528] rounded-apple-xl border border-white/10 shadow-md transition-all duration-350',
        hover && 'hover:border-brand/40 hover:shadow-apple-xl hover:-translate-y-1',
        onClick && 'cursor-pointer',
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  )
}
