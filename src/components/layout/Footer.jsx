import { CONTACT, SERVICES, tel } from '../../data.js'
import { goToService } from '../../scroll.js'

const social = 'grid size-11 place-items-center rounded-full border border-[#2a2b30] text-sm font-semibold text-white no-underline hover:border-brand hover:bg-brand'
const link = 'no-underline hover:text-white'

export default function Footer() {
  return (
    <footer className="bg-[#060607] px-[max(5vw,16px)] pt-14 pb-7 text-[15px] text-[#a3a7ad]">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#home"><img className="h-[52px] w-auto" src="/img/logo.png" alt="Janatha Garage" width="154" height="52" /></a>
            <p className="mt-4">Ajman's trusted workshop for all makes, with quality parts and oil at affordable prices.</p>
            <div className="mt-4 flex gap-2.5">
              <a className={social} href="https://www.facebook.com/" aria-label="Facebook">f</a>
              <a className={social} href="https://www.instagram.com/" aria-label="Instagram">ig</a>
              <a className={social} href="https://www.linkedin.com/" aria-label="LinkedIn">in</a>
            </div>
          </div>
          <div>
            <h4 className="mt-0 mb-3.5 text-[15px] text-white">Services</h4>
            <ul className="m-0 grid list-none gap-2 p-0">
              {SERVICES.map((s, i) => (
                <li key={s.k}><a className={link} href="#services" onClick={(e) => { e.preventDefault(); e.stopPropagation(); goToService(i) }}>{s.t}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mt-0 mb-3.5 text-[15px] text-white">Company</h4>
            <ul className="m-0 grid list-none gap-2 p-0">
              <li><a className={link} href="#about">About Us</a></li>
              <li><a className={link} href="#gallery">Gallery</a></li>
              <li><a className={link} href={CONTACT.blog}>Blog</a></li>
              <li><a className={link} href="#faq">FAQs</a></li>
              <li><a className={link} href="#contact">Contacts</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mt-0 mb-3.5 text-[15px] text-white">Visit us</h4>
            <ul className="m-0 grid list-none gap-2 p-0">
              <li>{CONTACT.address}</li>
              {CONTACT.phones.map((p) => <li key={p}><a className={link} href={tel(p)}>{p}</a></li>)}
              <li><a className={link} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-2.5 border-t border-[#1e1f23] pt-5 text-sm">
          <span>© {new Date().getFullYear()} Janatha Garage. All rights reserved.</span>
          <span>{CONTACT.address}</span>
        </div>
      </div>
    </footer>
  )
}
