import { useCallback, useState } from 'react'
import Layout from '../components/layout/Layout.jsx'
import PageBanner, { Accent } from '../components/common/PageBanner.jsx'
import { Band, Wrap } from '../components/common/ui.jsx'
import Lightbox from '../components/sections/gallery/Lightbox.jsx'
import VisitUs from '../components/sections/shared/VisitUs.jsx'
import { GALLERY, withBase } from '../data.js'
import { bookLink } from '../routes.js'

const PAGE = 'gallery'

// Photos for this page: the gallery set with the car render slotted in at index 7.
const SHOTS = GALLERY.map(([src, cap]) => ({ src: withBase(`/img/${src}.jpg`), cap }))
const PHOTOS = [
  ...SHOTS.slice(0, 7),
  { src: withBase('/img/red-sedan.png'), cap: 'Every make, every model', contain: true },
  ...SHOTS.slice(7),
]

// Masonry-like layout: these indexes take a larger tile on wide screens.
// 4 columns x 6 rows, filled with no gaps; wide 3:1 shots take the wide tiles.
const TILE = [
  'lg:col-span-2 lg:row-span-2', 'lg:col-span-2', '', 'lg:row-span-2', 'lg:col-span-2', '',
  '', '', 'lg:col-span-2 lg:row-span-2', 'lg:col-span-2', 'lg:col-span-4',
]

// Gallery page (/gallery/)
export default function GalleryPage() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const move = useCallback((d) => setOpen((i) => (i + d + PHOTOS.length) % PHOTOS.length), [])

  return (
    <Layout page={PAGE}>
      <PageBanner
        crumbs={[['Gallery']]}
        title={<>Inside the <Accent>workshop</Accent></>}
        intro="A look at our team at work: diagnostics, tyre checks, detailing and the final quality check before every car goes home."
        image={withBase('/img/ajman-best-car-workshop.jpg')} imagePos="50% 40%" />

      <Band data-tone="light">
        <Wrap>
          <div className="grid auto-rows-[clamp(180px,22vw,280px)] gap-3.5 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4">
            {PHOTOS.map((p, i) => (
              <button key={p.src} type="button" onClick={() => setOpen(i)} data-a="up" style={{ '--d': `${(i % 3) * 0.08}s` }}
                className={`group relative cursor-zoom-in overflow-hidden rounded-[20px] border-0 p-0 ${p.contain ? 'bg-blk' : 'bg-card'} ${TILE[i] || ''}`}
                aria-label={`Open photo: ${p.cap}`}>
                <img src={p.src} alt={p.cap} loading="lazy"
                  className={`size-full transition duration-900 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105 ${p.contain ? 'object-contain p-6' : 'object-cover'}`} />
                <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blk/80 px-3 py-1.5 text-left text-sm text-white">{p.cap}</span>
                  <span className="grid size-9 flex-none translate-y-2 place-items-center rounded-full bg-brand text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">+</span>
                </span>
              </button>
            ))}
          </div>
        </Wrap>
      </Band>

      <VisitUs bookHref={bookLink(PAGE)} title="See the workshop in person"
        text="Drop by Al Jerf Industrial 3, or book a slot online and we'll confirm it by phone." />

      {open !== null && <Lightbox photos={PHOTOS} index={open} onClose={close} onMove={move} />}
    </Layout>
  )
}
