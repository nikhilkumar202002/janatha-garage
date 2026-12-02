import { MAKES } from '../../../data.js'
import { Band, SectionHead, Wrap } from '../../common/ui.jsx'

/* ---------- Makes marquee ---------- */
export default function Makes() {
  return (
    <Band id="makes" data-tone="dark" className="pb-[clamp(40px,5vw,72px)]!">
      <Wrap>
        <SectionHead kick="All makes welcome" title="We repair all makes of automobiles" note="Specialists in American and European models." />
      </Wrap>
      <div className="edge-fade mt-9 overflow-hidden border-y border-line" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-14 py-[26px]">
          {[...MAKES, ...MAKES].map((m, i) => (
            <span key={i} className="marquee-word text-[clamp(22px,3vw,36px)] font-extrabold tracking-[-.02em] whitespace-nowrap [font-stretch:125%]">{m}</span>
          ))}
        </div>
      </div>
    </Band>
  )
}
