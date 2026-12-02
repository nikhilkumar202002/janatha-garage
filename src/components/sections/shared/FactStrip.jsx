import { Icon } from '../../common/Icon.jsx'
import { CONTACT } from '../../../data.js'

const FACTS = [
  ['pin', 'Workshop', CONTACT.address],
  ['clock', 'Open', 'Sat – Thu, 9 AM – 10 PM'],
  ['phone', '24h breakdown', CONTACT.breakdown],
]

export default function FactStrip() {
  return (
    <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 text-sm sm:grid-cols-3" data-a="up" style={{ '--d': '.3s' }}>
      {FACTS.map(([ic, k, v]) => (
        <div key={k} className="flex items-center gap-3 bg-[rgba(10,10,12,.55)] px-4 py-3.5 backdrop-blur-md">
          <Icon name={ic} className="text-brand" />
          <div><dt className="text-white/60">{k}</dt><dd className="m-0 font-semibold">{v}</dd></div>
        </div>
      ))}
    </dl>
  )
}
