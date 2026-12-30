'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/utils/styles'

type AnimateVariant =
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'fade-in'
  | 'zoom-in'
  | 'blur-in'

const VARIANT_CLASS: Record<AnimateVariant, string> = {
  'fade-up': 'animate-fade-up',
  'fade-down': 'animate-fade-down',
  'fade-left': 'animate-fade-left',
  'fade-right': 'animate-fade-right',
  'fade-in': 'animate-fade-in-simple',
  'zoom-in': 'animate-zoom-in',
  'blur-in': 'animate-blur-in',
}

export default function AnimateOnScroll({
  children,
  className,
  id,
  variant = 'fade-up',
}: {
  children: React.ReactNode
  className?: string
  id?: string
  variant?: AnimateVariant
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0, rootMargin: '200px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div id={id} ref={ref} className={cn(inView ? VARIANT_CLASS[variant] : 'opacity-0', className)}>
      {children}
    </div>
  )
}
