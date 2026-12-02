import { STATS } from '../../../data.js'
import { Band, Kicker, Wrap, twoCol } from '../../common/ui.jsx'
import useCountUp from '../../../hooks/useCountUp.js'

/* ---------- In numbers ---------- */
function StatRow({ n, dec = 0, suffix, label, inv, delay }) {
  const [ref, value] = useCountUp(n, dec)
  return (
    <div data-a="up" style={{ '--d': delay }}
      className={`grid items-center gap-1 border-t-[1.5px] border-ink px-[clamp(18px,2.4vw,30px)] py-[clamp(16px,2vw,24px)] first:border-t-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-5 ${inv ? 'bg-ink text-surface' : ''}`}>
      <b className="text-[clamp(44px,6vw,80px)] leading-none font-extrabold tracking-[-.03em] [font-stretch:125%]">
        <span ref={ref}>{value}</span>{suffix && <em className="text-brand not-italic">{suffix}</em>}
      </b>
      <span className={inv ? 'text-surface/75' : 'text-mute'}>{label}</span>
    </div>
  )
}

export default function Numbers() {
  return (
    <Band as="div">
      <Wrap className={`${twoCol} items-start lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]`}>
        <div data-a="left">
          <Kicker>In numbers</Kicker>
          <h2 className="text-[clamp(34px,4.8vw,60px)] uppercase">Ajman trusts its cars to us</h2>
          <p className="mt-[18px] text-mute">Two decades of repairs, a full workshop team and customers who keep coming back.</p>
        </div>
        <div className="overflow-hidden rounded border-[1.5px] border-ink">
          {STATS.map((s, i) => <StatRow key={s.label} {...s} inv={i === STATS.length - 1} delay={`${i * 0.1}s`} />)}
        </div>
      </Wrap>
    </Band>
  )
}
