import { useEffect } from 'react'

export default function Lightbox({ photos, index, onClose, onMove }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' }
  }, [onClose, onMove])

  const p = photos[index]
  const ctrl = 'grid size-12 place-items-center rounded-full border border-white/25 bg-white/10 text-xl text-white backdrop-blur hover:bg-brand hover:border-brand cursor-pointer'
  return (
    <div role="dialog" aria-modal="true" aria-label={p.cap}
      className="fixed inset-0 z-[80] grid grid-rows-[auto_minmax(0,1fr)_auto] gap-4 bg-blk/95 p-4 backdrop-blur-sm sm:p-8"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="flex items-center justify-between text-sm text-white/70">
        <span>{index + 1} / {photos.length}</span>
        <button className={ctrl} aria-label="Close" onClick={onClose} autoFocus>×</button>
      </div>
      <img key={p.src} src={p.src} alt={p.cap} className={`mx-auto max-h-full w-auto max-w-full self-center rounded-2xl ${p.contain ? 'bg-white/5 p-6' : 'object-contain'}`} />
      <div className="flex items-center justify-between gap-4 text-white">
        <button className={ctrl} aria-label="Previous photo" onClick={() => onMove(-1)}>←</button>
        <p className="m-0 text-center">{p.cap}</p>
        <button className={ctrl} aria-label="Next photo" onClick={() => onMove(1)}>→</button>
      </div>
    </div>
  )
}
