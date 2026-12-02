import {
  About, Advantages, Booking, Faq, Featured, Gallery, Hero, HowItWorks,
  Makes, Numbers, Pricing, Repairs, ServicesCar, Tapes,
} from '../components/sections/home'

export default function Home() {
  return (
    <main>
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
    </main>
  )
}
