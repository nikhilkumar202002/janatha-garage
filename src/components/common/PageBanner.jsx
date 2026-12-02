import { PATHS } from '../../data.js'

// Banner at the top of every inner page: breadcrumb, title, intro, optional photo and extras.
// crumbs: [['Services', '/services/'], ['Vehicle Detailing']] — the last one is the current page.
export default function PageBanner({ crumbs = [], title, intro, image, imagePos = '70% 40%', aside, children }) {
  return (
    <section data-tone="light"
      className="relative isolate mx-[15px] mt-1 mb-[15px] overflow-hidden rounded-[clamp(14px,1.6vw,20px)] bg-blk text-white">
      {image && (
        <div id="heroImg" className="absolute inset-x-0 -top-[6%] bottom-0 bg-cover bg-no-repeat brightness-110 will-change-transform"
          style={{ backgroundImage: `url(${image})`, backgroundPosition: imagePos }} />
      )}
      {!image && <div className="absolute inset-0 bg-[radial-gradient(90%_120%_at_85%_20%,#2a1418_0%,#0d0d0f_60%)]" />}
      <div className="hero-shade pointer-events-none absolute inset-0" />

      <div className={`relative z-10 mx-auto grid max-w-[calc(1240px+10vw)] items-end gap-[clamp(24px,4vw,56px)] px-[max(5vw,16px)] lg:max-w-none lg:px-[95px] pt-[clamp(48px,7vw,96px)] pb-[clamp(28px,4vw,48px)]
        ${aside ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center' : 'min-h-[clamp(340px,50svh,520px)]'}`}>
        <div>
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/70" data-a="up">
            <a href={PATHS.home} className="no-underline hover:text-white">Home</a>
            {crumbs.map(([label, href]) => (
              <span key={label}>
                <span className="mx-2" aria-hidden="true">/</span>
                {href ? <a href={href} className="no-underline hover:text-white">{label}</a> : <span aria-current="page" className="text-white">{label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="max-w-[18ch] text-[clamp(38px,6vw,80px)]" data-a="up" style={{ '--d': '.1s' }}>{title}</h1>
          {intro && <p className="mt-5 max-w-[56ch] text-lg text-[#d5d7da]" data-a="up" style={{ '--d': '.2s' }}>{intro}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  )
}

// A red word inside a banner title.
export const Accent = ({ children }) => <em className="text-brand not-italic">{children}</em>
