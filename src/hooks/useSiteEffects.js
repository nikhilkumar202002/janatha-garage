import { useEffect } from 'react'
import { initLenis, scrollToSection, reduceMotion } from '../scroll.js'

// Page-wide effects: smooth scroll, anchor links, scroll reveals,
// colour blending between sections, progress bar, header state and hero parallax.
export default function useSiteEffects() {
  // Smooth scroll + in-page anchor links
  useEffect(() => {
    const stop = initLenis()
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const href = a.getAttribute('href')
      if (href.length < 2) return
      e.preventDefault()
      scrollToSection(href)
    }
    document.addEventListener('click', onClick)
    // Arriving with a hash (e.g. /#book from the About page): scroll once the page has rendered.
    const hash = window.location.hash
    const t = hash.length > 1 ? setTimeout(() => scrollToSection(hash), 120) : null
    return () => { stop(); clearTimeout(t); document.removeEventListener('click', onClick) }
  }, [])

  // Reveal on scroll: elements with data-a (and .route) get class "in"
  useEffect(() => {
    const targets = document.querySelectorAll('[data-a], .route')
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in'))
      return
    }
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Scroll-driven: tone blending, progress bar, header border, floating button, hero parallax
  useEffect(() => {
    const reduce = reduceMotion()
    const prog = document.getElementById('prog')
    const hdr = document.getElementById('hdr')
    const fab = document.getElementById('fab')
    const hero = document.getElementById('heroImg')
    const pin = document.getElementById('pin')
    const tones = [...document.querySelectorAll('main [data-tone]')]

    const onScroll = () => {
      const y = window.scrollY
      const h = window.innerHeight
      const max = document.documentElement.scrollHeight - h
      const mid = h * 0.5
      if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      hdr?.classList.toggle('is-scrolled', y > 10)
      if (fab) {
        const r = pin?.getBoundingClientRect()
        const overServices = r && r.top < mid && r.bottom > mid
        fab.dataset.show = String(y > h * 0.8 && !overServices)
      }
      let tone = 'dark'
      for (const s of tones) {
        const r = s.getBoundingClientRect()
        if (r.top <= mid && r.bottom > mid) { tone = s.dataset.tone; break }
      }
      if (document.body.dataset.tone !== tone) document.body.dataset.tone = tone
      if (!reduce && hero && y < h * 1.2) hero.style.transform = `translate3d(0,${y * 0.28}px,0) scale(1.06)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}
