import { Icon } from '../../common/Icon.jsx'
import Photo from '../../common/Photo.jsx'
import { Band, btn, Kicker, twoCol, Wrap } from '../../common/ui.jsx'
import { PATHS, withBase } from '../../../data.js'

export default function About() {
  return (
    <Band id="about" data-tone="light">
      <Wrap className={`${twoCol} items-stretch lg:grid-cols-2`}>
        <Photo src={withBase('/img/janatha-garage-best-workshopinajman-1.jpg')} alt="Janatha Garage technician working under a car on the lift" className="min-h-[320px] lg:min-h-[460px]">
          <div className="absolute bottom-5 left-5 z-10 rounded-2xl bg-brand px-5 py-4 font-semibold text-white">
            <b className="block text-4xl leading-none [font-stretch:125%]">10+</b>years leading Ajman's auto care
          </div>
        </Photo>
        <div data-a="right" style={{ '--d': '.15s' }}>
          <Kicker>About company</Kicker>
          <h2>Welcome to Janatha Garage, the best garage in Ajman</h2>
          <p className="mt-5">We are a dependable automotive company staffed by experienced specialists, working mainly on American and European models. For about a decade we have led the local industry by earning trust through quality: from mechanical and electrical work to parts and vehicle detailing.</p>
          <p className="text-mute">We serve all makes of vehicle, using quality parts and oil at affordable prices.</p>
          <a className={`${btn.accent} mb-2`} href={PATHS.about}>More about us <Icon name="arrow" /></a>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {[
              ['Our mission', 'Quality, reliability and sustainability in every job, lasting customer relationships, and a smaller environmental footprint.'],
              ['Our vision', "To raise industry standards and become car owners' first choice, while supporting a greener future for our community."],
              ['Our values', 'Quality. Reliability. Sustainability.'],
            ].map(([h, t]) => (
              <div key={h} className="border-t-2 border-ink pt-3.5">
                <h3 className="mb-1.5 text-[17px]">{h}</h3>
                <p className="m-0 text-[15px] text-mute">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </Band>
  )
}
