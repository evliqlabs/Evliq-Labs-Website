import React from 'react'
import Link from 'next/link'
import { clsx } from 'clsx'

interface LogoProps {
  variant?: 'dark' | 'white'
  className?: string
  id?: string
}

export default function Logo({
  variant = 'dark',
  className,
  id = 'navbar-logo',
}: LogoProps) {
  const isDark = variant === 'dark'

  return (
    <Link
      href="/"
      className={clsx('flex items-center group relative transition-opacity duration-200 hover:opacity-90', className)}
      id={id}
      aria-label="Evliq Labs Home"
    >
      <img
        src={isDark ? '/evliq-brand-dark.png' : '/evliq-brand-white.png'}
        alt="Evliqlabs"
        className="h-7 md:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </Link>
  )
}
