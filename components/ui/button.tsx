import React from 'react'
import { clsx } from 'clsx'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
  href?: string
  children: React.ReactNode
}

const variantClasses = {
  primary: [
    'bg-[#1e1e1e] text-white font-semibold shadow-md',
    'hover:bg-black hover:shadow-lg hover:scale-[1.02]',
    'focus-visible:ring-2 focus-visible:ring-[#1e1e1e] focus-visible:ring-offset-2',
  ].join(' '),
  secondary: [
    'bg-[#f5f5f7] text-[#1e1e1e] font-medium border border-zinc-200',
    'hover:bg-[#e8e8ed] hover:text-black hover:scale-[1.02]',
  ].join(' '),
  ghost: [
    'text-zinc-600 font-medium',
    'hover:text-[#1e1e1e] hover:bg-black/5',
  ].join(' '),
  outline: [
    'border border-[#1e1e1e] text-[#1e1e1e] font-semibold bg-transparent',
    'hover:bg-[#1e1e1e] hover:text-white',
  ].join(' '),
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm rounded-full',
  md: 'px-6 py-3 text-base rounded-full',
  lg: 'px-8 py-4 text-lg rounded-full',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = clsx(
    'inline-flex items-center justify-center gap-2',
    'transition-all duration-300 ease-out',
    'cursor-pointer select-none relative overflow-hidden',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    className
  )

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
