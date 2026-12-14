import { useEffect, useState } from 'react'
import { Icon } from '../../common/Icon.jsx'
import { mailtoLink, RequestReady, today, validate } from '../../common/RequestReady.jsx'
import { btn } from '../../common/ui.jsx'
import { CONTACT, HERO_TITLES, serviceName, SERVICES, tel, withBase } from '../../../data.js'

const label = 'grid gap-1.5 text-[13px] font-semibold text-[#d5d7da]'

function QuickForm() {
  const [f, setF] = useState({ name: '', phone: '', svc: '', car: '', date: '' })
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState(null)
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: false }) }
  const err = (k) => (errors[k] ? 'field-err' : '')

  const submit = (e) => {
    e.preventDefault()
    const v = validate(f, ['name', 'phone', 'svc'])
    setErrors(v.errors)
    if (!v.ok) return setMsg({ error: 'Please add your name, phone number and the service you need.' })
    const svc = serviceName(f.svc)
    setMsg({ name: f.name.trim(), svc, href: mailtoLink(svc, `Name: ${f.name}\nPhone: ${f.phone}\nService: ${svc}\nCar: ${f.car}\nPreferred date: ${f.date}`) })
  }

  return (
    <form
      noValidate onSubmit={submit} data-a="right" style={{ '--d': '.25s' }}
      className="field-glass relative rounded-3xl border border-white/15 bg-[rgba(10,10,12,.5)] p-[clamp(20px,2.4vw,30px)] text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.8),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-[10px] backdrop-saturate-150
        before:absolute before:inset-x-7 before:-top-px before:h-0.5 before:rounded before:bg-linear-to-r before:from-transparent before:via-brand before:to-transparent before:content-['']"
    >
      <h3 className="mb-1.5 text-2xl font-extrabold [font-stretch:125%]">Get a free estimate</h3>
      <p className="mb-[18px] text-sm text-[#b9bcc2]">Tell us what your car needs. We call back within working hours.</p>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className={label}>Your name<input className={err('name')} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Full name" /></label>
        <label className={label}>Phone<input className={err('phone')} value={f.phone} onChange={set('phone')} type="tel" autoComplete="tel" placeholder="+971 5x xxx xxxx" /></label>
        <label className={`${label} sm:col-span-2`}>Service
          <select className={err('svc')} value={f.svc} onChange={set('svc')}>
            <option value="">Choose a service</option>
            {SERVICES.map((s) => <option key={s.k} value={s.k}>{s.t}</option>)}
            <option value="other">Other / not sure</option>
          </select>
        </label>
        <label className={label}>Car make and model<input value={f.car} onChange={set('car')} placeholder="e.g. Ford Explorer" /></label>
        <label className={label}>Preferred date<input value={f.date} onChange={set('date')} type="date" min={today()} /></label>
      </div>
      <button className={`${btn.red} mt-[18px]`} type="submit">Get estimate <Icon name="arrow" /></button>
      <RequestReady msg={msg} dark />
      <div className="mt-4 flex flex-wrap justify-between gap-x-3.5 gap-y-1.5 border-t border-white/10 pt-4 text-[13px] text-[#a3a7ad]">
        <span>Sat – Thu <b className="whitespace-nowrap text-white">9 AM – 10 PM</b></span>
        <span>24h line <b className="whitespace-nowrap text-white">{CONTACT.breakdown}</b></span>
      </div>
    </form>
  )
}

export default function Hero() {
  const [cur, setCur] = useState(0)
  const [restart, setRestart] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCur((c) => (c + 1) % HERO_TITLES.length), 5200)
    return () => clearInterval(id)
  }, [restart])

  return (
    <section id="home" data-tone="light"
      className="relative isolate mx-[15px] mt-1 mb-[15px] overflow-hidden rounded-[clamp(14px,1.6vw,20px)] bg-blk text-white">
      <div id="heroImg" style={{ backgroundImage: `url(${withBase('/img/hero-customer.jpg')})` }} className="absolute inset-x-0 -top-[6%] bottom-0 bg-cover bg-[62%_30%] bg-no-repeat brightness-125 contrast-105 will-change-transform" />
      <div className="hero-shade pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto grid max-w-[calc(1240px+10vw)] items-center gap-[clamp(28px,4vw,56px)] px-[max(5vw,16px)] lg:max-w-none lg:px-[95px] py-[clamp(40px,6vw,88px)] lg:min-h-[min(88svh,800px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,.9fr)]">
        <div>
          <div className="relative min-h-[clamp(170px,19vw,250px)]" aria-live="polite">
            {HERO_TITLES.map(([a, b], i) => (
              <div key={i} className={`absolute inset-x-0 bottom-0 transition duration-900 ease-[cubic-bezier(.2,.8,.2,1)] ${i === cur ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'}`}>
                <h1 className="text-[clamp(38px,6vw,80px)]">{a}<em className="text-brand not-italic">{b}</em></h1>
              </div>
            ))}
          </div>
          <div className="mt-[22px] mb-6 flex gap-2">
            {HERO_TITLES.map((_, i) => (
              <button key={i} aria-label={`Slide ${i + 1}`} onClick={() => { setCur(i); setRestart((r) => r + 1) }}
                className="h-11 w-10 cursor-pointer border-0 bg-transparent p-0">
                <span className={`block h-[3px] rounded-sm transition-colors ${i === cur ? 'bg-brand' : 'bg-white/30'}`} />
              </button>
            ))}
          </div>
          <p className="max-w-[52ch] text-lg text-[#d5d7da]">Vehicle damage? We'll fix it. Car repair, accident damage repair and full servicing for every make, with a focus on American and European models.</p>
          <div className="flex flex-wrap gap-3">
            <a className={`${btn.accent}`} href="#services">Our Services <Icon name="arrow" /></a>
            <a className={btn.ghost} href={tel(CONTACT.phones[0])}>Call {CONTACT.phones[0]}</a>
          </div>
        </div>
        <QuickForm />
      </div>
    </section>
  )
}
