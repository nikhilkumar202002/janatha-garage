import { useEffect, useRef, useState } from 'react'
import { reduceMotion } from '../scroll.js'

// Counts from 0 to `to` once the element is in view.
export default function useCountUp(to, dec = 0, duration = 1600) {
  const ref = useRef(null)
  const [value, setValue] = useState((0).toFixed(dec))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduceMotion() || !('IntersectionObserver' in window)) { setValue(to.toFixed(dec)); return }
    let raf
    const run = () => {
      const t0 = performance.now()
      const tick = (t) => {
        const q = Math.min(1, (t - t0) / duration)
        setValue((to * (1 - Math.pow(1 - q, 3))).toFixed(dec))
        if (q < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { run(); io.disconnect() }
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, dec, duration])

  return [ref, value]
}
