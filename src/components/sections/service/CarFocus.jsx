import { Icon } from '../../common/Icon.jsx'
import { SERVICES, withBase } from '../../../data.js'

// The red car with this service's point lit up and the others dimmed.
export default function CarFocus({ service }) {
  return (
    <div className="relative mx-auto aspect-[2.65] w-full max-w-[640px]" data-a="right" style={{ '--d': '.2s' }} aria-hidden="true">
      <picture>
        <source srcSet={withBase('/img/red-sedan.webp')} type="image/webp" />
        <img src={withBase('/img/red-sedan.png')} alt="" width="1600" height="533" className="absolute top-[4%] left-0 h-auto w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.5)]" />
      </picture>
      <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line x1={service.x} y1={service.y} x2={service.tx} y2={service.ty} stroke="#fff" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {SERVICES.map((s) => {
        const on = s.k === service.k
        return (
          <span key={s.k} style={{ left: `${s.x}%`, top: `${s.y}%` }}
            className={`absolute grid -translate-1/2 place-items-center rounded-full border text-white transition
              ${on ? 'size-12 border-white bg-brand-dark shadow-[0_0_0_6px_#e8405859]' : 'size-7 border-white/30 bg-[#151518]/80 opacity-50'}`}>
            {on && <span className="absolute inset-0 animate-ping rounded-full border-2 border-brand motion-reduce:hidden" />}
            <Icon name={s.icon} className={on ? 'size-6!' : 'size-3.5!'} />
          </span>
        )
      })}
    </div>
  )
}
