import React from 'react'
import { clsx } from 'clsx'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  titleHighlight?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  titleHighlight,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  const isCenter = align === 'center'

  return (
    <div className={clsx('max-w-3xl', isCenter && 'mx-auto text-center', className)}>
      {eyebrow && (
        <div className="eyebrow mb-4">{eyebrow}</div>
      )}

      <h2 className="headline-lg text-[#1e1e1e] mb-5">
        {titleHighlight ? (
          <>
            {title}{' '}
            <span className="gradient-text">{titleHighlight}</span>
          </>
        ) : (
          title
        )}
      </h2>

      {description && (
        <p className="subheadline text-zinc-600">
          {description}
        </p>
      )}
    </div>
  )
}
