'use client'

import React, { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { clsx } from 'clsx'

/* ─── Scroll Reveal ────────────────────────────────────────────── */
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
    up:    { hidden: { opacity: 0, y: 28 },   visible: { opacity: 1, y: 0 } },
    down:  { hidden: { opacity: 0, y: -28 },  visible: { opacity: 1, y: 0 } },
    left:  { hidden: { opacity: 0, x: 28 },   visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: -28 },  visible: { opacity: 1, x: 0 } },
    none:  { hidden: { opacity: 0 },           visible: { opacity: 1 } },
    scale: { hidden: { opacity: 0, scale: 0.94 }, visible: { opacity: 1, scale: 1 } },
  }

  return (
    <motion.div
      ref={ref}
      className={clsx(className)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[direction]}
      transition={{
        duration: 0.72,
        delay: delay / 1000,
        ease: [0.25, 0.46, 0.45, 0.94], // Apple's cubic-bezier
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
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.65,
            ease: [0.25, 0.46, 0.45, 0.94],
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

export function ParallaxSection({ children, className, speed = 0.3 }: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 60}px`, `-${speed * 60}px`])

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
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.55,
            delay: delay / 1000 + i * 0.06,
            ease: [0.25, 0.46, 0.45, 0.94],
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
      whileHover={{ y: -5, transition: { duration: 0.25, ease: 'easeOut' } }}
    >
      {children}
    </motion.div>
  )
}
