import Layout from '../components/layout/Layout.jsx'
import { Icon } from '../components/common/Icon.jsx'
import PageBanner, { Accent } from '../components/common/PageBanner.jsx'
import ServiceCards from '../components/common/ServiceCards.jsx'
import { Band, SectionHead, Wrap } from '../components/common/ui.jsx'
import Featured from '../components/sections/shared/Featured.jsx'
import HowItWorks from '../components/sections/shared/HowItWorks.jsx'
import Makes from '../components/sections/shared/Makes.jsx'
import Pricing from '../components/sections/shared/Pricing.jsx'
import Repairs from '../components/sections/shared/Repairs.jsx'
import ServicesCar from '../components/sections/shared/ServicesCar.jsx'
import Tapes from '../components/sections/shared/Tapes.jsx'
import VisitUs from '../components/sections/shared/VisitUs.jsx'
import { servicePath, SERVICES, withBase } from '../data.js'
import { bookLink } from '../routes.js'

const PAGE = 'services'

// Services overview (/services/)
export default function ServicesPage() {
  return (
    <Layout page={PAGE}>
      <PageBanner
        crumbs={[['Services']]}
        title={<>Expert car care, <Accent>start to finish</Accent></>}
        intro="Seven core services for every make, with a focus on American and European models. Pick a service to see what's included, or scroll the car below."
        image={withBase('/img/carrepair-dubai-ajman.jpg')} imagePos="60% 40%">
        <div className="mt-7 flex flex-wrap gap-2" data-a="up" style={{ '--d': '.3s' }}>
          {SERVICES.map((s) => (
            <a key={s.k} href={servicePath(s)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-sm text-white no-underline backdrop-blur transition hover:border-brand hover:bg-brand">
              <Icon name={s.icon} className="size-4!" />{s.t}
            </a>
          ))}
        </div>
      </PageBanner>

      <Band data-tone="light">
        <Wrap>
          <SectionHead kick="Our services" title="Choose what your car needs" note="Every service comes with upfront pricing and our 24-month / 24,000 km nationwide warranty." />
          <ServiceCards feature />
        </Wrap>
      </Band>

      <ServicesCar />
      <Tapes />
      <section data-tone="light"><Featured /></section>
      <HowItWorks />
      <Pricing bookHref={bookLink(PAGE)} />
      <Repairs />
      <Makes />
      <VisitUs bookHref={bookLink(PAGE)} title="Not sure what your car needs?"
        text="Tell us the symptoms and our technicians will diagnose the fault and explain the price before any work starts." />
    </Layout>
  )
}
