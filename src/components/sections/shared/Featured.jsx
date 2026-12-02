import { Icon } from '../../common/Icon.jsx'
import { Band, SectionHead, Wrap } from '../../common/ui.jsx'
import { FEATURED } from '../../../data.js'

/* ---------- Featured services ---------- */
export default function Featured() {
  return (
    <Band as="div" id="featured">
      <Wrap>
        <SectionHead kick="What we do best" title="Our featured services" note="Certified technicians, modern diagnostic tools and quality parts for every job, big or small." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map(([ic, t, d], i) => (
            <div key={t} data-a="up" style={{ '--d': `${i * 0.07}s` }}
              className="group rounded-[20px] bg-card p-7 transition duration-400 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1.5 hover:bg-blk hover:text-white">
              <Icon name={ic} className="mb-4 size-[38px]! text-brand" />
              <h3 className="mb-2">{t}</h3>
              <p className="m-0 text-mute group-hover:text-[#b8bbc0]">{d}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </Band>
  )
}
