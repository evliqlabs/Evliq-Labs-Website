import React from 'react'
import { clsx } from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'brand' | 'subtle' | 'outline' | 'dark'
  size?: 'sm' | 'md'
  className?: string
}

const variantClasses = {
  brand: 'bg-[#1e1e1e] text-white font-semibold',
  subtle: 'bg-black/5 text-[#1e1e1e] border border-black/10 font-medium',
  outline: 'border border-zinc-300 text-[#1e1e1e] bg-transparent font-medium',
  dark: 'bg-[#f5f5f7] text-zinc-700 border border-zinc-200 font-medium',
}

const sizeClasses = {
  sm: 'px-2.5 py-1 text-xs rounded-full',
  md: 'px-3.5 py-1.5 text-sm rounded-full',
}

export default function Badge({
  children,
  variant = 'subtle',
  size = 'sm',
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 tracking-wide uppercase',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  )
}
