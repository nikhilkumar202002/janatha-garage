import { Icon } from '../../common/Icon.jsx'
import { Band, SectionHead, Wrap } from '../../common/ui.jsx'

const VALUES = [
  { icon: 'target', title: 'Our mission', text: 'Quality, reliability and sustainability in every job, lasting customer relationships, and a smaller environmental footprint.' },
  { icon: 'eye', title: 'Our vision', text: "To raise industry standards and become car owners' first choice, while supporting a greener future for our community." },
  { icon: 'leaf', title: 'Our values', text: 'Quality. Reliability. Sustainability.' },
]

export default function MissionVision() {
  return (
    <Band data-tone="dark">
      <Wrap>
        <SectionHead kick="What drives us" title="Mission, vision and values" />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <article key={v.title} data-a="up" style={{ '--d': `${i * 0.12}s` }}
              className="group relative overflow-hidden rounded-3xl border border-line bg-card p-[clamp(22px,2.6vw,34px)] transition duration-500 hover:-translate-y-1.5 hover:border-brand">
              <span className="absolute -top-6 -right-2 text-[120px] leading-none font-black text-white/[.04] [font-stretch:125%]" aria-hidden="true">{i + 1}</span>
              <span className="mb-6 grid size-14 place-items-center rounded-2xl bg-brand text-white transition duration-500 group-hover:rotate-6">
                <Icon name={v.icon} className="size-7!" />
              </span>
              <h3 className="mb-3 text-2xl">{v.title}</h3>
              <p className="m-0 text-mute">{v.text}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </Band>
  )
}
