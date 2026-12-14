import Layout from '../components/layout/Layout.jsx'
import { Icon } from '../components/common/Icon.jsx'
import PageBanner, { Accent } from '../components/common/PageBanner.jsx'
import SocialLinks from '../components/common/SocialLinks.jsx'
import { Band, btn, SectionHead, Wrap } from '../components/common/ui.jsx'
import Booking from '../components/sections/shared/Booking.jsx'
import FactStrip from '../components/sections/shared/FactStrip.jsx'
import Faq from '../components/sections/shared/Faq.jsx'
import { CONTACT, tel, withBase } from '../data.js'

const PAGE = 'contacts'

const CARDS = [
  { icon: 'phone', title: 'Call us', lines: CONTACT.phones },
  { icon: 'tow', title: '24-hour breakdown', lines: [CONTACT.breakdown, 'Roadside help, mobile repairs and towing'], href: tel(CONTACT.breakdown), cta: 'Call breakdown line', red: true },
  { icon: 'mail', title: 'Email', lines: [CONTACT.email, 'We reply within working hours'], href: `mailto:${CONTACT.email}`, cta: 'Send email' },
  { icon: 'clock', title: 'Opening hours', lines: ['Saturday – Thursday', '9:00 AM – 10:00 PM', 'Friday closed'] },
]

// Map: the iframe loads on the live site; the link below works everywhere.
const MAP_EMBED = 'https://maps.google.com/maps?q=CGJR%2B5XH%20Ajman&z=15&output=embed'

// Contacts page (/contacts/)
export default function ContactsPage() {
  return (
    <Layout page={PAGE}>
      <PageBanner
        crumbs={[['Contacts']]}
        title={<>Get in <Accent>touch</Accent></>}
        intro="Call, email or visit our workshop in Al Jerf Industrial 3, Ajman. For a breakdown, our 24-hour line is always open."
        image={withBase('/img/mechanic-customer.jpg')} imagePos="60% 30%">
        <FactStrip />
      </PageBanner>

      <Band data-tone="light">
        <Wrap>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((c, i) => (
              <div key={c.title} data-a="up" style={{ '--d': `${i * 0.08}s` }}
                className={`flex flex-col rounded-3xl p-6 ${c.red ? 'bg-brand text-white' : 'bg-card'}`}>
                <span className={`mb-6 grid size-12 place-items-center rounded-2xl ${c.red ? 'bg-white text-brand' : 'bg-brand text-white'}`}><Icon name={c.icon} /></span>
                <h3 className="mb-2">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className={`m-0 ${c.red ? 'text-white/85' : 'text-mute'}`}>
                    {l.startsWith('+')
                      ? <a href={tel(l)} className={`no-underline hover:underline ${c.red ? 'text-white' : 'text-ink hover:text-brand'}`}>{l}</a>
                      : l}
                  </p>
                ))}
                {c.href && (
                  <a href={c.href} className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold no-underline ${c.red ? 'text-white' : 'text-brand'}`}>
                    {c.cta} <Icon name="arrow" className="size-4!" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 grid overflow-hidden rounded-3xl border border-line lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]" data-a="up">
            <div className="flex flex-col p-[clamp(22px,3vw,36px)]">
              <SectionHead kick="Find us" title="Al Jerf Industrial 3, Ajman" />
              <p className="mt-4 text-mute">Plus code <b className="text-ink">{CONTACT.plusCode}</b>. Search it in Google Maps for turn-by-turn directions to the workshop.</p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
                <a className={btn.accent} href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <Icon name="arrow" /></a>
                <SocialLinks className="[&_a]:border-line [&_a]:text-ink [&_a:hover]:text-white" />
              </div>
            </div>
            {/* Wrapper stretches to the left column's height; the map fills it. */}
            <div className="relative min-h-[340px] bg-card">
              <iframe title="Janatha Garage on Google Maps" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 grayscale-[.3]" />
            </div>
          </div>
        </Wrap>
      </Band>

      <Booking title="Book a service" />
      <Faq className="" />
    </Layout>
  )
}
