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
    'bg-brand text-dark-bg font-semibold',
    'hover:bg-brand-hover hover:shadow-brand',
    'focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg',
    'btn-shimmer',
  ].join(' '),
  secondary: [
    'bg-dark-surface2 text-evliqTextPrimary font-medium border border-dark-border',
    'hover:border-brand hover:text-brand hover:bg-dark-surface3',
  ].join(' '),
  ghost: [
    'text-evliqTextSecondary font-medium',
    'hover:text-brand hover:bg-dark-surface2',
  ].join(' '),
  outline: [
    'border border-brand text-brand font-semibold bg-transparent',
    'hover:bg-brand hover:text-dark-bg',
    'btn-shimmer',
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
