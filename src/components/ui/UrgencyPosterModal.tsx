/** Cartel publicitario de urgencias que se muestra al entrar al sitio. */

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Phone, X } from 'lucide-react'

const POSTER_IMAGE = '/assets/pages/inicio/banner/cartel-urgencias-sim.webp'
const POSTER_STORAGE_KEY = 'sim-cartel-urgencias-ultima-visualizacion'

function today(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function wasShownToday(): boolean {
  try {
    return window.localStorage.getItem(POSTER_STORAGE_KEY) === today()
  } catch {
    return false
  }
}

export default function UrgencyPosterModal() {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    try {
      window.localStorage.setItem(POSTER_STORAGE_KEY, today())
    } catch {
      // El cierre funciona también cuando el navegador bloquea localStorage.
    }
  }, [])

  useEffect(() => {
    if (wasShownToday()) return
    const timer = window.setTimeout(() => setOpen(true), 500)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused.current?.focus?.()
    }
  }, [open, close])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" role="presentation">
      <div onClick={close} className="absolute inset-0 bg-azul-profundo/70 backdrop-blur-sm" aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Cartel informativo de atención veterinaria de urgencias"
        className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[min(92vw,34rem)] flex-col items-center overflow-hidden rounded-2xl bg-white p-2 shadow-[0_25px_60px_-15px_rgba(7,52,91,0.45)] animate-[sim-modal-in_220ms_ease-out] sm:max-h-[calc(100dvh-3rem)] sm:p-3"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Cerrar cartel de urgencias"
          className="absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-azul-petroleo shadow-md transition hover:bg-azul-muy-claro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <img
          src={POSTER_IMAGE}
          alt="Atención de urgencias veterinarias S.I.M. Se reciben únicamente por llamada. Comunícate al 302 238 6320 para orientación y gestión de atención para tu mascota."
          className="min-h-0 max-h-[calc(100dvh-7rem)] w-auto max-w-full rounded-xl object-contain sm:max-h-[calc(100dvh-9rem)]"
          fetchPriority="high"
        />
        <a
          href="tel:+573022386320"
          onClick={close}
          className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-azul-petroleo px-4 text-sm font-bold text-white transition hover:bg-azul-oscuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-petroleo focus-visible:ring-offset-2"
        >
          <Phone size={17} aria-hidden="true" />
          Llamar por urgencias: 302 238 6320
        </a>
      </div>
    </div>,
    document.body,
  )
}
