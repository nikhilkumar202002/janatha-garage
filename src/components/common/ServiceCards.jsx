import { Icon } from './Icon.jsx'
import { servicePath, SERVICES } from '../../data.js'

// Grid of service cards linking to each service page.
// feature: the first card is large (used on About and Services). exclude: hide one service (used on a service page).
export default function ServiceCards({ feature = false, exclude }) {
  const list = SERVICES.filter((s) => s.k !== exclude)
  const big = (i) => feature && i === 0
  // With a 2x2 lead card, widen the last two cards so the 4-column grid has no gaps.
  const wide = (i) => feature && i >= list.length - 2

  return (
    <div className={`mt-10 grid gap-3.5 sm:grid-cols-2 ${feature ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {list.map((s, i) => (
        <a key={s.k} href={servicePath(s)} data-a="up" style={{ '--d': `${(i % 4) * 0.07}s` }}
          className={`group flex flex-col rounded-[20px] border border-line p-6 no-underline transition duration-400 hover:-translate-y-1 hover:border-blk hover:bg-blk hover:text-white
            ${big(i) ? 'lg:col-span-2 lg:row-span-2 lg:bg-card' : ''} ${wide(i) ? 'lg:col-span-2' : ''}`}>
          <Icon name={s.icon} className={`mb-auto text-brand ${big(i) ? 'size-11!' : 'size-8!'}`} />
          <h3 className={`mt-8 mb-2 ${big(i) ? 'lg:text-3xl' : 'text-lg'}`}>{s.t}</h3>
          <p className="m-0 text-[15px] text-mute group-hover:text-[#b8bbc0]">{big(i) ? s.intro : s.lines[0]}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            Learn more <Icon name="arrow" className="size-4! transition group-hover:translate-x-1" />
          </span>
        </a>
      ))}
    </div>
  )
}
