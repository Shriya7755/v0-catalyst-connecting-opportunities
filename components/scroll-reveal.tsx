"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export default function ScrollReveal({
  as: Tag = "div",
  className,
  threshold = 0.2,
  delay = 0,
  children,
}: {
  as?: any
  className?: string
  threshold?: number
  delay?: number
  children: React.ReactNode
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setInView(true), delay)
            io.unobserve(el)
          }
        })
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, delay])

  return (
    <Tag
      ref={ref as any}
      className={cn(
        // starts slightly below and faded, then transitions in
        "translate-y-4 opacity-0 transition-all duration-700 ease-out",
        inView && "translate-y-0 opacity-100",
        className,
      )}
    >
      {children}
    </Tag>
  )
}
