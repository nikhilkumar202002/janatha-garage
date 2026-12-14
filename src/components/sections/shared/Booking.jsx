import { useState } from 'react'
import { Icon } from '../../common/Icon.jsx'
import { mailtoLink, RequestReady, today, validate } from '../../common/RequestReady.jsx'
import { Band, btn, Kicker, Wrap } from '../../common/ui.jsx'
import { CONTACT, serviceName, SERVICES, tel } from '../../../data.js'
import { serviceFromUrl } from '../../../routes.js'

const label = 'grid gap-1.5 text-[13px] font-semibold text-[#3b3e44]'

const fieldset = 'm-0 mb-5 grid gap-3 border-0 p-0 sm:grid-cols-2'

const legend = 'mb-3 text-[17px] font-bold [font-stretch:110%]'

const numLink = 'text-inherit no-underline hover:text-brand hover:underline'
const Num = ({ n }) => <a href={tel(n)} className={numLink}>{n}</a>

const empty = { name: '', phone: '', email: '', make: '', model: '', svc: '', date: '', time: '', notes: '' }

function InfoItem({ href, icon, title, sub }) {
  const Tag = href ? 'a' : 'div'
  return (
    <Tag href={href} className="flex items-start gap-3.5 rounded-2xl border border-line p-4 no-underline transition-colors hover:border-brand">
      <Icon name={icon} className="mt-0.5 text-brand" />
      <span><b className="block">{title}</b><span className="text-[15px] text-mute">{sub}</span></span>
    </Tag>
  )
}

export default function Booking({ service = '', title = 'Book your visit to Janatha Garage' }) {
  const [f, setF] = useState(() => ({ ...empty, svc: service || serviceFromUrl() }))
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState(null)
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: false }) }
  const err = (k) => (errors[k] ? 'field-err' : '')

  const submit = (e) => {
    e.preventDefault()
    const v = validate(f, ['name', 'phone'])
    setErrors(v.errors)
    if (!v.ok) return setMsg({ error: 'Please add your name and phone number so we can confirm your slot.' })
    const svc = serviceName(f.svc)
    setMsg({
      name: f.name.trim(), svc,
      href: mailtoLink(svc, `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nCar: ${f.make} ${f.model}\nService: ${svc}\nPreferred: ${f.date} ${f.time}\nNotes: ${f.notes}`),
    })
  }

  return (
    <Band id="book" data-tone="dark">
      <Wrap className="grid gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div data-a="left" id="contact">
          <Kicker>Schedule auto service</Kicker>
          <h2>{title}</h2>
          <p className="mt-[18px] text-mute">Tell us about you and your car. We'll confirm your slot by phone.</p>
          <div className="mt-7 grid gap-3.5">
            <InfoItem href={CONTACT.mapUrl} icon="pin" title={CONTACT.address} sub={`Plus code ${CONTACT.plusCode} · open in Google Maps`} />
            <InfoItem icon="phone" title={<Num n={CONTACT.phones[0]} />}
              sub={CONTACT.phones.slice(1).map((n, i) => <span key={n}>{i > 0 && ' · '}<Num n={n} /></span>)} />
            <InfoItem href={`mailto:${CONTACT.email}`} icon="mail" title={CONTACT.email} sub="We reply within working hours" />
            <InfoItem icon="clock" title={CONTACT.hours} sub={<>Friday closed · 24-hour breakdown line <Num n={CONTACT.breakdown} /></>} />
          </div>
        </div>

        <form noValidate onSubmit={submit} data-a="zoom" style={{ '--d': '.15s' }}
          className="rounded-3xl bg-white p-[clamp(20px,3vw,36px)] text-blk">
          <fieldset className={fieldset}>
            <legend className={legend}>Contact info</legend>
            <label className={label}>Full name<input className={err('name')} value={f.name} onChange={set('name')} autoComplete="name" /></label>
            <label className={label}>Phone<input className={err('phone')} value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" placeholder="+971" /></label>
            <label className={`${label} sm:col-span-2`}>Email<input value={f.email} onChange={set('email')} type="email" autoComplete="email" /></label>
          </fieldset>
          <fieldset className={fieldset}>
            <legend className={legend}>Car details</legend>
            <label className={label}>Make<input value={f.make} onChange={set('make')} placeholder="e.g. Ford" /></label>
            <label className={label}>Model and year<input value={f.model} onChange={set('model')} placeholder="e.g. Explorer 2021" /></label>
          </fieldset>
          <fieldset className={fieldset}>
            <legend className={legend}>Appointment details</legend>
            <label className={`${label} sm:col-span-2`}>Service
              <select value={f.svc} onChange={set('svc')}>
                <option value="">Choose a service</option>
                {SERVICES.map((s) => <option key={s.k} value={s.k}>{s.t}</option>)}
                <option value="other">Other / not sure</option>
              </select>
            </label>
            <label className={label}>Preferred date<input value={f.date} onChange={set('date')} type="date" min={today()} /></label>
            <label className={label}>Preferred time<input value={f.time} onChange={set('time')} type="time" min="09:00" max="22:00" /></label>
            <label className={`${label} sm:col-span-2`}>Notes<textarea value={f.notes} onChange={set('notes')} rows={3} /></label>
          </fieldset>
          <p className="text-sm text-[#5c6067]">Your requested date and time may not be available. We'll call to confirm the nearest slot.</p>
          <button className={btn.red} type="submit">Request appointment</button>
          <RequestReady msg={msg} />
        </form>
      </Wrap>
    </Band>
  )
}
