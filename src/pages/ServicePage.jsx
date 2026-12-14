import Layout from '../components/layout/Layout.jsx'
import { Icon } from '../components/common/Icon.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import ServiceCards from '../components/common/ServiceCards.jsx'
import { Band, btn, SectionHead, Wrap } from '../components/common/ui.jsx'
import CarFocus from '../components/sections/service/CarFocus.jsx'
import Included from '../components/sections/service/Included.jsx'
import Booking from '../components/sections/shared/Booking.jsx'
import Faq from '../components/sections/shared/Faq.jsx'
import HowItWorks from '../components/sections/shared/HowItWorks.jsx'
import { CONTACT, PATHS, SERVICES, tel } from '../data.js'

// One service page (/car-services/<slug>/). `serviceKey` comes from the page's HTML file.
export default function ServicePage({ serviceKey }) {
  const service = SERVICES.find((s) => s.k === serviceKey) || SERVICES[0]
  const page = `service:${service.k}`

  return (
    <Layout page={page} section="services">
      <PageBanner
        crumbs={[['Services', PATHS.services], [service.t]]}
        title={service.t}
        intro={service.intro}
        aside={<CarFocus service={service} />}>
        <div className="mt-7 flex flex-wrap gap-3" data-a="up" style={{ '--d': '.3s' }}>
          <a className={btn.accent} href="#book">Book this service <Icon name="arrow" /></a>
          <a className={btn.ghost} href={tel(CONTACT.phones[0])}>Call {CONTACT.phones[0]}</a>
        </div>
      </PageBanner>

      <Included service={service} />
      <HowItWorks />

      <Band data-tone="light">
        <Wrap>
          <SectionHead kick="More services" title="Anything else your car needs?">
            <a href={PATHS.services} className="text-sm font-semibold text-brand no-underline">All services →</a>
          </SectionHead>
          <ServiceCards exclude={service.k} />
        </Wrap>
      </Band>

      <Booking service={service.k} title={`Book ${service.t.toLowerCase()}`} />
      <Faq className="" />
    </Layout>
  )
}
