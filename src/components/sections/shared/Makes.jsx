import { Band, SectionHead, Wrap } from '../../common/ui.jsx'
import { MAKES, withBase } from '../../../data.js'

// Tile width per breakpoint: 2 / 3 / 4 / 5 / 7 per row (gap-4 = 16px). Rows are centred, so a short last row sits in the middle.
const tile = 'w-[calc((100%-16px)/2)] sm:w-[calc((100%-32px)/3)] md:w-[calc((100%-48px)/4)] lg:w-[calc((100%-64px)/5)] xl:w-[calc((100%-96px)/7)]'

/* ---------- Makes logo grid ---------- */
export default function Makes() {
  return (
    <Band id="makes" data-tone="light" className="bg-white">
      <Wrap>
        <SectionHead kick="All makes welcome" title="We repair all makes of automobiles" note="Specialists in American and European models." />
        <ul className="mt-10 flex list-none flex-wrap justify-center gap-4 p-0">
          {MAKES.map(([file, name], i) => (
            <li key={file} data-a="up" style={{ '--d': `${(i % 7) * 0.05}s` }}
              className={`${tile} grid aspect-[3/2] place-items-center rounded-2xl border border-line bg-white p-[clamp(14px,1.8vw,22px)] transition duration-300 hover:-translate-y-1 hover:border-blk hover:shadow-[0_18px_36px_-22px_rgba(0,0,0,.35)]`}>
              <img src={withBase(`/car-logo/${file}`)} alt={name} title={name} loading="lazy" className="max-h-full max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </Wrap>
    </Band>
  )
}
