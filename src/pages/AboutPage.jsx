import Layout from '../components/layout/Layout.jsx'
import PageBanner, { Accent } from '../components/common/PageBanner.jsx'
import ServiceCards from '../components/common/ServiceCards.jsx'
import { Band, SectionHead, Wrap } from '../components/common/ui.jsx'
import MissionVision from '../components/sections/about/MissionVision.jsx'
import Story from '../components/sections/about/Story.jsx'
import Advantages from '../components/sections/shared/Advantages.jsx'
import FactStrip from '../components/sections/shared/FactStrip.jsx'
import HowItWorks from '../components/sections/shared/HowItWorks.jsx'
import Makes from '../components/sections/shared/Makes.jsx'
import Numbers from '../components/sections/shared/Numbers.jsx'
import VisitUs from '../components/sections/shared/VisitUs.jsx'
import { withBase } from '../data.js'
import { bookLink } from '../routes.js'

const PAGE = 'about'

// About page (/about-us/)
export default function AboutPage() {
  return (
    <Layout page={PAGE}>
      <PageBanner
        crumbs={[['About us']]}
        title={<>About <Accent>Janatha</Accent> Garage</>}
        intro="Experienced specialists in American and European cars, looking after all makes from our workshop in Al Jerf Industrial 3, Ajman."
        image={withBase('/img/carworkshop-ajman-dubai.jpg')} imagePos="40% 40%">
        <FactStrip />
      </PageBanner>
      <Story />
      <section data-tone="light"><Numbers /></section>
      <MissionVision />
      <Advantages />
      <Band data-tone="light">
        <Wrap>
          <SectionHead kick="What we do" title="Seven services under one roof" note="From routine oil changes to roadside rescue, every job is handled by our own team." />
          <ServiceCards feature />
        </Wrap>
      </Band>
      <HowItWorks />
      <Makes />
      <VisitUs bookHref={bookLink(PAGE)} />
    </Layout>
  )
}
