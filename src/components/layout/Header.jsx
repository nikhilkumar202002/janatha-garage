import { useState } from 'react'
import { Icon } from '../common/Icon.jsx'
import { CONTACT, SERVICES, tel } from '../../data.js'
import { goToService } from '../../scroll.js'
import { btn } from '../common/ui.jsx'

const linkCls = 'rounded-full px-3 py-2.5 text-[15px] font-medium no-underline hover:bg-surface'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header id="hdr" className="group/hdr sticky top-0 z-50 border-b border-transparent bg-surface/90 backdrop-blur-md transition-colors [&.is-scrolled]:border-line">
      <nav className="mx-auto flex max-w-[calc(1240px+10vw)] items-center gap-5 px-[max(5vw,16px)] py-3 lg:max-w-none lg:px-[95px]" aria-label="Main">
        <a href="#home">
          <img className="logo-auto h-12 w-auto transition-[height] duration-300 group-[.is-scrolled]/hdr:h-10" src="/img/logo.png" alt="Janatha Garage" width="142" height="48" />
        </a>

        <div
          onClick={(e) => e.target.closest('a') && setOpen(false)}
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col items-stretch border-b border-line bg-surface px-[max(5vw,16px)] pt-3 pb-5
            nav:static nav:ml-auto nav:flex nav:flex-row nav:items-center nav:gap-0.5 nav:rounded-full nav:border nav:bg-card nav:p-1`}
        >
          <a className={linkCls} href="#home">Home</a>
          <a className={linkCls} href="#about">About Us</a>
          <div className="group/dd relative">
            <button type="button" aria-haspopup="true" className={`${linkCls} cursor-pointer border-0 bg-transparent text-inherit`}>Services ▾</button>
            <div className="pl-3 nav:invisible nav:absolute nav:top-full nav:-left-2 nav:min-w-[280px] nav:translate-y-2 nav:rounded-2xl nav:bg-white nav:p-2 nav:text-blk nav:opacity-0 nav:shadow-[0_24px_48px_-20px_rgba(0,0,0,.4)] nav:transition nav:group-focus-within/dd:visible nav:group-focus-within/dd:translate-y-0 nav:group-focus-within/dd:opacity-100 nav:group-hover/dd:visible nav:group-hover/dd:translate-y-0 nav:group-hover/dd:opacity-100">
              {SERVICES.map((s, i) => (
                <a key={s.k} href="#services"
                  className="block rounded-lg px-3 py-2.5 text-[15px] no-underline hover:bg-[#f3f3f5] hover:text-brand"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpen(false); goToService(i) }}>
                  {s.t}
                </a>
              ))}
            </div>
          </div>
          <a className={linkCls} href="#gallery">Gallery</a>
          <a className={linkCls} href={CONTACT.blog}>Blog</a>
          <a className={linkCls} href="#contact">Contacts</a>
        </div>

        <a className={`${btn.accent} max-nav:hidden!`} href="#book">Book appointment</a>
        <button
          className="ml-auto grid size-11 place-items-center rounded-[10px] border border-line bg-transparent text-inherit nav:hidden"
          aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name="menu" />
        </button>
      </nav>
    </header>
  )
}
