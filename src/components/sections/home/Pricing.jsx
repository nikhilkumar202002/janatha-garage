import { PRICES } from '../../../data.js'
import { Band, Kicker, Wrap, btn, twoCol } from '../../common/ui.jsx'

/* ---------- Pricing ---------- */
export default function Pricing() {
  return (
    <Band id="pricing" data-tone="light">
      <Wrap className={`${twoCol} items-start lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]`}>
        <div data-a="left">
          <Kicker>Pricing</Kicker>
          <h2>Clear engine pricing, no surprises</h2>
          <p className="mt-[18px] text-mute">Upfront, transparent prices in UAE dirhams. Call or book online for a quote on any other job.</p>
          <a className={btn.accent} href="#book">Get a quote</a>
        </div>
        <div data-a="up" style={{ '--d': '.15s' }} className="overflow-x-auto">
          <table className="w-full border-collapse text-base max-sm:text-[13px]">
            <thead>
              <tr className="text-left text-sm font-semibold text-mute">
                <th className="border-b border-line px-1.5 py-4 font-semibold">Service</th>
                <th className="border-b border-line px-1.5 py-4 text-right font-semibold whitespace-nowrap">Price (AED)</th>
              </tr>
            </thead>
            <tbody>
              {PRICES.map(([t, p]) => (
                <tr key={t} className="transition-colors hover:bg-card">
                  <td className="border-b border-line px-1.5 py-4">{t}</td>
                  <td className="border-b border-line px-1.5 py-4 text-right whitespace-nowrap tabular-nums"><b className="text-xl [font-stretch:115%]">{p}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Wrap>
    </Band>
  )
}
