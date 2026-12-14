import { Icon } from '../../common/Icon.jsx'
import { Band, Kicker, SectionHead, Wrap } from '../../common/ui.jsx'
import { FEATURES } from '../../../data.js'

export default function Included({ service }) {
  return (
    <Band data-tone="light">
      <Wrap>
        <SectionHead kick="What's included" title="What we do for your car" note={service.intro} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {service.includes.map(([h, t], i) => (
            <article key={h} data-a="up" style={{ '--d': `${i * 0.1}s` }}
              className="group rounded-3xl bg-card p-[clamp(22px,2.4vw,30px)] transition duration-400 hover:-translate-y-1.5 hover:bg-blk hover:text-white">
              <span className="mb-8 grid size-12 place-items-center rounded-2xl bg-brand text-white"><Icon name={i === 0 ? service.icon : 'check'} /></span>
              <h3 className="mb-2 text-[22px]">{h}</h3>
              <p className="m-0 text-mute group-hover:text-[#b8bbc0]">{t}</p>
            </article>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="rounded-3xl border border-line p-[clamp(22px,2.4vw,30px)]" data-a="up">
            <Kicker>In short</Kicker>
            <ul className="m-0 grid list-none gap-3 p-0">
              {service.lines.map((l) => (
                <li key={l} className="flex items-start gap-3"><Icon name="check" className="mt-0.5 text-brand" />{l}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-blk p-[clamp(22px,2.4vw,30px)] text-white" data-a="up" style={{ '--d': '.1s' }}>
            <span className="mb-3.5 inline-flex items-center gap-2.5 font-semibold text-brand before:h-0.5 before:w-7 before:bg-current">Every job comes with</span>
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
              {FEATURES.map(([ic, t]) => (
                <li key={t} className="flex items-center gap-3 text-[15px]"><Icon name={ic} className="text-brand" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Wrap>
    </Band>
  )
}
