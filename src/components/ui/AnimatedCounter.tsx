/**
 * src/components/ui/AnimatedCounter.tsx
 *
 * Contador animado que cuenta desde cero hasta el valor objetivo
 * cuando el elemento entra en el viewport.
 */
import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  target: number
  prefix?: string
  duration?: number
  className?: string
}

export default function AnimatedCounter({
  target,
  prefix = '+',
  duration = 2000,
  className = '',
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const start = performance.now()
          const animate = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${target}`}>
      {prefix}
      {count.toLocaleString('es-CO')}
    </span>
  )
}
