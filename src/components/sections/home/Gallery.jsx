import { useRef } from 'react'
import { Band, SectionHead, Wrap } from '../../common/ui.jsx'
import { GALLERY, PATHS, withBase } from '../../../data.js'

/* ---------- Gallery ---------- */
export default function Gallery() {
  const ref = useRef(null)
  const step = () => (ref.current?.querySelector('figure')?.offsetWidth || 300) + 16
  const move = (dir) => ref.current?.scrollBy({ left: dir * step(), behavior: 'smooth' })
  const navBtn = 'size-12 cursor-pointer rounded-full border border-line bg-transparent text-xl text-ink hover:border-brand hover:text-brand'
  return (
    <Band id="gallery" data-tone="light">
      <Wrap>
        <SectionHead kick="Our service gallery" title="Inside the workshop">
          <div className="flex items-center gap-2">
            <a href={PATHS.gallery} className="mr-2 text-sm font-semibold text-brand no-underline">Full gallery →</a>
            <button className={navBtn} aria-label="Previous" onClick={() => move(-1)}>←</button>
            <button className={navBtn} aria-label="Next" onClick={() => move(1)}>→</button>
          </div>
        </SectionHead>
        <div ref={ref} tabIndex={0} data-a="right"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }}
          className="mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {GALLERY.map(([src, cap]) => (
            <figure key={src} className="group relative m-0 aspect-[3/2] flex-[0_0_clamp(260px,38vw,480px)] snap-start overflow-hidden rounded-[20px]">
              <img src={withBase(`/img/${src}.jpg`)} alt={cap} loading="lazy" className="size-full object-cover transition duration-900 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-blk/80 px-3 py-1.5 text-sm text-white">{cap}</figcaption>
            </figure>
          ))}
        </div>
      </Wrap>
    </Band>
  )
}
