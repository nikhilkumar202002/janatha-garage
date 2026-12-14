// Smooth scrolling (Lenis) plus helpers any component can call.
import Lenis from 'lenis'

let lenis = null
export const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initLenis() {
  if (reduceMotion() || lenis) return () => {}
  lenis = new Lenis({ duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true })
  let id
  const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
  id = requestAnimationFrame(raf)
  return () => { cancelAnimationFrame(id); lenis.destroy(); lenis = null }
}

export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y)
  else window.scrollTo({ top: y, behavior: reduceMotion() ? 'auto' : 'smooth' })
}

export function scrollToSection(selector) {
  const el = document.querySelector(selector)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -80 })
  else el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' })
}

// Ask the services car section to scroll to a given service (index).
export const goToService = (i) => window.dispatchEvent(new CustomEvent('jg:service', { detail: i }))
