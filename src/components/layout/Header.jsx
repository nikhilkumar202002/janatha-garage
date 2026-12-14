import { useState } from 'react'
import { Icon } from '../common/Icon.jsx'
import { btn } from '../common/ui.jsx'
import { PATHS, servicePath, SERVICES, withBase } from '../../data.js'
import { bookLink } from '../../routes.js'

const linkCls = 'rounded-full px-3 py-2.5 text-[15px] font-medium no-underline hover:bg-surface'

const activeCls = 'bg-surface font-semibold text-acc'

// `section` says which top-level item to highlight: home, about, services, gallery, blog, contacts.
export default function Header({ page, section = page }) {
  const [open, setOpen] = useState(false)
  const item = (key) => ({
    className: `${linkCls} ${section === key ? activeCls : ''}`,
    'aria-current': section === key ? 'page' : undefined,
  })

  return (
    <header id="hdr" className="group/hdr sticky top-0 z-50 border-b border-transparent bg-surface/90 backdrop-blur-md transition-colors [&.is-scrolled]:border-line">
      <nav className="mx-auto flex max-w-[calc(1240px+10vw)] items-center gap-5 px-[max(5vw,16px)] py-3 lg:max-w-none lg:px-[95px]" aria-label="Main">
        <a href={PATHS.home}>
          <img className="logo-auto h-12 w-auto transition-[height] duration-300 group-[.is-scrolled]/hdr:h-10" src={withBase('/img/logo.png')} alt="Janatha Garage" width="142" height="48" />
        </a>

        <div
          onClick={(e) => e.target.closest('a') && setOpen(false)}
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100svh-80px)] flex-col items-stretch overflow-y-auto border-b border-line bg-surface px-[max(5vw,16px)] pt-3 pb-5
            nav:static nav:ml-auto nav:flex nav:max-h-none nav:flex-row nav:items-center nav:gap-0.5 nav:overflow-visible nav:rounded-full nav:border nav:bg-card nav:p-1`}
        >
          <a {...item('home')} href={PATHS.home}>Home</a>
          <a {...item('about')} href={PATHS.about}>About Us</a>
          <div className="group/dd relative">
            <a {...item('services')} href={PATHS.services} aria-haspopup="true" className={`${item('services').className} block`}>Services ▾</a>
            <div className="pl-3 nav:invisible nav:absolute nav:top-full nav:-left-2 nav:min-w-[290px] nav:translate-y-2 nav:rounded-2xl nav:bg-white nav:p-2 nav:text-blk nav:opacity-0 nav:shadow-[0_24px_48px_-20px_rgba(0,0,0,.4)] nav:transition nav:group-focus-within/dd:visible nav:group-focus-within/dd:translate-y-0 nav:group-focus-within/dd:opacity-100 nav:group-hover/dd:visible nav:group-hover/dd:translate-y-0 nav:group-hover/dd:opacity-100">
              {SERVICES.map((s) => (
                <a key={s.k} href={servicePath(s)}
                  aria-current={page === `service:${s.k}` ? 'page' : undefined}
                  className="block rounded-lg px-3 py-2.5 text-[15px] no-underline hover:bg-[#f3f3f5] hover:text-brand aria-[current=page]:font-semibold aria-[current=page]:text-brand">
                  {s.t}
                </a>
              ))}
              <a href={PATHS.services} className="mt-1 block rounded-lg border-t border-[#ececf0] px-3 pt-3 pb-2.5 text-[15px] font-semibold text-brand no-underline hover:bg-[#f3f3f5]">All services →</a>
            </div>
          </div>
          <a {...item('gallery')} href={PATHS.gallery}>Gallery</a>
          <a {...item('blog')} href={PATHS.blog}>Blog</a>
          <a {...item('contacts')} href={PATHS.contacts}>Contacts</a>
        </div>

        <a className={`${btn.accent} max-nav:hidden!`} href={bookLink(page)}>Book appointment</a>
        <button
          className="ml-auto grid size-11 place-items-center rounded-[10px] border border-line bg-transparent text-inherit nav:hidden"
          aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name="menu" />
        </button>
      </nav>
    </header>
  )
}
