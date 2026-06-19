import React from 'react'
import { clsx } from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'brand' | 'subtle' | 'outline' | 'dark'
  size?: 'sm' | 'md'
  className?: string
}

const variantClasses = {
  brand: 'bg-brand text-dark-bg font-semibold',
  subtle: 'bg-brand/10 text-brand border border-brand/20 font-medium',
  outline: 'border border-brand/40 text-brand bg-transparent font-medium',
  dark: 'bg-dark-surface2 text-evliqTextSecondary border border-dark-border font-medium',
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
