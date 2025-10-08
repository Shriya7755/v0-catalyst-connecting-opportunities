"use client"

import { useEffect, useState } from "react"

export function Metric({
  label,
  value,
  suffix = "",
  duration = 900,
}: {
  label: string
  value: number
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      setCount(Math.round(value * (0.2 + 0.8 * p)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="text-3xl font-semibold tracking-tight">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  )
}
