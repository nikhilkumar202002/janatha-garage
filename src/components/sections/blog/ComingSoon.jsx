import { Icon } from '../../common/Icon.jsx'
import { btn } from '../../common/ui.jsx'
import { FAQS, PATHS, POSTS } from '../../../data.js'
import { bookLink } from '../../../routes.js'

const PAGE = 'blog'

// Shown until posts are added to POSTS in src/data.js.
export default function ComingSoon() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="flex flex-col justify-between rounded-3xl bg-blk p-[clamp(24px,3vw,40px)] text-white" data-a="left">
        <div>
          <span className="mb-6 grid size-14 place-items-center rounded-2xl bg-brand"><Icon name="wrench" className="size-7!" /></span>
          <h2 className="text-[clamp(28px,3.4vw,40px)]">Car care articles are on the way</h2>
          <p className="mt-4 text-[#b9bcc2]">We're putting together practical guides from our workshop. Until then, here are the questions drivers ask us most.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className={btn.accent} href={bookLink(PAGE)}>Book appointment <Icon name="arrow" /></a>
          <a className={btn.ghost} href={PATHS.services}>Our services</a>
        </div>
      </div>
      <div className="grid gap-3.5" data-a="right">
        {FAQS.map(([q, a]) => (
          <div key={q} className="rounded-3xl bg-card p-6">
            <h3 className="mb-2 text-lg">{q}</h3>
            <p className="m-0 text-mute">{a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
