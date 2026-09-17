'use client'

import React, { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { clsx } from 'clsx'

/* ─── Apple Cubic-Bezier Easing ────────────────────────────────── */
const APPLE_EASE = [0.25, 0.1, 0.25, 1.0] as const

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none' | 'scale'
  once?: boolean
  amount?: number
}

export default function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = 'up',
  once = true,
  amount = 0.15,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, amount })

  const variants = {
    up:    { hidden: { opacity: 0, y: 24, scale: 0.99 }, visible: { opacity: 1, y: 0, scale: 1 } },
    down:  { hidden: { opacity: 0, y: -24, scale: 0.99 }, visible: { opacity: 1, y: 0, scale: 1 } },
    left:  { hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } },
    none:  { hidden: { opacity: 0 }, visible: { opacity: 1 } },
    scale: { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } },
  }

  return (
    <motion.div
      ref={ref}
      className={clsx(className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[direction]}
      transition={{
        duration: 0.75,
        delay: delay / 1000,
        ease: APPLE_EASE,
      }}
    >
      {children}
    </motion.div>
  )
}

/* ─── Stagger Container ────────────────────────────────────────── */
interface StaggerContainerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  once?: boolean
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.08,
  once = true,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      className={clsx(className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  )
}

/* ─── Stagger Item ─────────────────────────────────────────────── */
interface StaggerItemProps {
  children: React.ReactNode
  className?: string
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div
      className={clsx(className)}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.65,
            ease: APPLE_EASE,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/* ─── Parallax Section ─────────────────────────────────────────── */
interface ParallaxSectionProps {
  children: React.ReactNode
  className?: string
  speed?: number
}

export function ParallaxSection({ children, className, speed = 0.25 }: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 50}px`, `-${speed * 50}px`])

  return (
    <div ref={ref} className={clsx('overflow-hidden', className)}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  )
}

/* ─── Text Reveal (word-by-word) ───────────────────────────────── */
interface TextRevealProps {
  text: string
  className?: string
  once?: boolean
  delay?: number
}

export function TextReveal({ text, className, once = true, delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once, amount: 0.5 })
  const words = text.split(' ')

  return (
    <span ref={ref} className={clsx('inline', className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={{ marginRight: '0.28em' }}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{
            duration: 0.5,
            delay: delay / 1000 + i * 0.05,
            ease: APPLE_EASE,
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

/* ─── Hover Card ───────────────────────────────────────────────── */
interface HoverCardProps {
  children: React.ReactNode
  className?: string
}

export function HoverCard({ children, className }: HoverCardProps) {
  return (
    <motion.div
      className={clsx(className)}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: APPLE_EASE } }}
    >
      {children}
    </motion.div>
  )
}
