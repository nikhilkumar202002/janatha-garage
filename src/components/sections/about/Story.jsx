import { Icon } from '../../common/Icon.jsx'
import { Band, btn, Kicker, MaskTitle, Wrap } from '../../common/ui.jsx'
import { PATHS, withBase } from '../../../data.js'
import { bookLink } from '../../../routes.js'

const PAGE = 'about'

export default function Story() {
  return (
    <Band data-tone="light">
      <Wrap className="grid items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div data-a="left">
          <Kicker>Our story</Kicker>
          <MaskTitle>Welcome to Janatha Garage, the best garage in Ajman</MaskTitle>
          <p className="mt-6 text-lg">We are a dependable automotive company staffed by experienced specialists, working mainly on American and European models.</p>
          <p className="text-mute">For about a decade we have led the local industry by earning trust through quality: from mechanical and electrical work to parts and vehicle detailing. We serve all makes of vehicle, using quality parts and oil at affordable prices, with upfront, transparent pricing on every job.</p>
          <p className="text-mute">Our certified technicians use modern diagnostic tools, and we back our work with a 24-month / 24,000 km nationwide warranty.</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a className={btn.accent} href={bookLink(PAGE)}>Book appointment <Icon name="arrow" /></a>
            <a className={`${btn.ghost} text-ink`} href={PATHS.services}>See our services</a>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] gap-3.5" data-a="right" style={{ '--d': '.15s' }}>
          <div className="row-span-2 overflow-hidden rounded-3xl">
            <img src={withBase('/img/mechanic-customer.jpg')} alt="Technician explaining an engine repair to a customer" width="1500" height="1001" loading="lazy" className="aspect-[3/4] size-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-3xl">
            <img src={withBase('/img/best-american-cars-repairs-1.jpg')} alt="Janatha Garage workshop front in Ajman" width="650" height="530" loading="lazy" className="aspect-square size-full object-cover" />
          </div>
          <div className="flex flex-col justify-end rounded-3xl bg-brand p-5 text-white">
            <b className="text-[clamp(40px,5vw,60px)] leading-none font-extrabold [font-stretch:125%]">10+</b>
            <span className="mt-2 font-semibold">years leading Ajman's auto care</span>
          </div>
        </div>
      </Wrap>
    </Band>
  )
}
