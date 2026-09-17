import React from 'react'
import Link from 'next/link'
import { clsx } from 'clsx'

interface LogoProps {
  variant?: 'dark' | 'white'
  className?: string
  id?: string
  showText?: boolean
}

export default function Logo({
  variant = 'dark',
  className,
  id = 'navbar-logo',
  showText = true,
}: LogoProps) {
  const isDark = variant === 'dark'

  return (
    <Link href="/" className={clsx('flex items-center gap-2.5 group relative', className)} id={id}>
      <img
        src="/logo-icon-nobg.png"
        alt="Evliq Labs Icon"
        className={clsx(
          'w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105',
          isDark ? 'brightness-0' : 'brightness-0 invert'
        )}
      />
      {showText && (
        <span className="text-2xl font-bold tracking-tight">
          <span className={isDark ? 'text-[#1e1e1e]' : 'text-white'}>Evliq</span>
          <span className={clsx('ml-1.5 font-semibold', isDark ? 'text-zinc-500' : 'text-zinc-300')}>Labs</span>
        </span>
      )}
    </Link>
  )
}
