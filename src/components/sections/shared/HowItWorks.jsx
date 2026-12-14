import { Icon } from '../../common/Icon.jsx'
import { Band, SectionHead, Wrap } from '../../common/ui.jsx'
import { STEPS } from '../../../data.js'

/* ---------- How it works ---------- */
export default function HowItWorks() {
  return (
    <Band id="how" data-tone="red">
      <Wrap>
        <SectionHead kick="How it works" title="From booking to back on the road" />
        <div className="route relative mt-12 grid gap-6 md:grid-cols-4">
          <span className="absolute top-7 bottom-7 left-[27px] w-0.5 bg-white/35 md:top-[27px] md:right-7 md:bottom-auto md:left-7 md:h-0.5 md:w-auto" />
          <span className="route-line absolute top-7 left-[27px] h-0 w-0.5 bg-blk transition-all duration-[1800ms] ease-[cubic-bezier(.2,.8,.2,1)] md:top-[27px] md:left-7 md:h-0.5 md:w-0" />
          {STEPS.map(([ic, t, d], i) => (
            <div key={t} data-a="up" style={{ '--d': `${i * 0.15}s` }} className="relative min-h-14 pl-[76px] md:pl-0">
              <i className="absolute top-0 left-0 mb-[18px] grid size-14 place-items-center rounded-full bg-blk text-white not-italic md:relative"><Icon name={ic} /></i>
              <h3 className="mb-1.5">{t}</h3>
              <p className="m-0 text-[15px] text-mute">{d}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </Band>
  )
}
