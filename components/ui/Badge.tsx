import React from 'react'
import { clsx } from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'brand' | 'subtle' | 'outline' | 'dark'
  size?: 'sm' | 'md'
  className?: string
}

const variantClasses = {
  brand: 'bg-[#22c55e] text-[#042f1a] font-bold',
  subtle: 'bg-[#22c55e]/10 text-[#4ade80] border border-[#22c55e]/25 font-medium',
  outline: 'border border-[#22c55e]/40 text-[#4ade80] bg-transparent font-medium',
  dark: 'bg-[#252528] text-zinc-300 border border-white/10 font-medium',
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
