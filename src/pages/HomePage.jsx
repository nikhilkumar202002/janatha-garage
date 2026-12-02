import Layout from '../components/layout/Layout.jsx'
import About from '../components/sections/home/About.jsx'
import Gallery from '../components/sections/home/Gallery.jsx'
import Hero from '../components/sections/home/Hero.jsx'
import Advantages from '../components/sections/shared/Advantages.jsx'
import Booking from '../components/sections/shared/Booking.jsx'
import Faq from '../components/sections/shared/Faq.jsx'
import Featured from '../components/sections/shared/Featured.jsx'
import HowItWorks from '../components/sections/shared/HowItWorks.jsx'
import Makes from '../components/sections/shared/Makes.jsx'
import Numbers from '../components/sections/shared/Numbers.jsx'
import Pricing from '../components/sections/shared/Pricing.jsx'
import Repairs from '../components/sections/shared/Repairs.jsx'
import ServicesCar from '../components/sections/shared/ServicesCar.jsx'
import Tapes from '../components/sections/shared/Tapes.jsx'

// Home page (/)
export default function HomePage() {
  return (
    <Layout page="home">
      <Hero />
      <section data-tone="light">
        <Numbers />
        <Featured />
      </section>
      <About />
      <ServicesCar />
      <Tapes />
      <Advantages />
      <HowItWorks />
      <Pricing />
      <Repairs />
      <Makes />
      <Gallery />
      <Faq />
      <Booking />
    </Layout>
  )
}
