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
    'bg-brand text-[#042f1a] font-bold shadow-brand',
    'hover:bg-brand-dark hover:shadow-brand-lg',
    'focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e1e1e]',
  ].join(' '),
  secondary: [
    'bg-[#252528] text-white font-medium border border-white/10',
    'hover:border-brand hover:text-brand hover:bg-[#2f2f34]',
  ].join(' '),
  ghost: [
    'text-zinc-300 font-medium',
    'hover:text-brand hover:bg-white/5',
  ].join(' '),
  outline: [
    'border border-brand text-brand font-semibold bg-transparent',
    'hover:bg-brand hover:text-[#042f1a]',
  ].join(' '),
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-xl',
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
