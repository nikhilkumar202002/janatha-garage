import { Band, Kicker, twoCol, Wrap } from '../../common/ui.jsx'
import { Icon } from '../../common/Icon.jsx'
import { FAQS } from '../../../data.js'

/* ---------- FAQ ---------- */
export default function Faq({ className = 'pt-0!' }) {
  return (
    <Band id="faq" data-tone="light" className={className}>
      <Wrap className={`${twoCol} lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]`}>
        <div data-a="left">
          <Kicker>FAQ</Kicker>
          <h2>Auto maintenance FAQs</h2>
          <p className="mt-[18px] text-mute">Can't find your answer? Call <span className="whitespace-nowrap">+971 54 408 7874</span>.</p>
        </div>
        <div data-a="up" style={{ '--d': '.15s' }}>
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[22px] text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-card transition-colors duration-300 group-open:bg-brand group-open:text-white">
                  <Icon name="plus" className="size-[18px]! group-open:hidden" />
                  <Icon name="minus" className="hidden size-[18px]! group-open:block" />
                </span>
              </summary>
              <p className="m-0 pb-5 text-mute">{a}</p>
            </details>
          ))}
        </div>
      </Wrap>
    </Band>
  )
}
