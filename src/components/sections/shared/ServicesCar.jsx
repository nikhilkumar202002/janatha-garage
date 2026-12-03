import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../common/Icon.jsx'
import { servicePath, SERVICES, withBase } from '../../../data.js'
import { scrollToY } from '../../../scroll.js'

const N = SERVICES.length

const shortScreen = '[@media(max-height:540px)]'

// Pinned section: scrolling steps through the seven services on the car.
export default function ServicesCar() {
  const [active, setActive] = useState(0)
  const pinRef = useRef(null)
  const stageRef = useRef(null)

  const span = () => pinRef.current.offsetHeight - stageRef.current.offsetHeight

  useEffect(() => {
    const update = () => {
      if (!pinRef.current) return
      const progress = -pinRef.current.getBoundingClientRect().top / span()
      setActive(Math.max(0, Math.min(N - 1, Math.floor(progress * N))))
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Jump to a service: hotspot clicks, plus the header menu and footer links.
  const goStep = (i) => {
    const top = pinRef.current.getBoundingClientRect().top + window.scrollY
    scrollToY(top + span() * ((i + 0.5) / N))
  }
  useEffect(() => {
    const onGo = (e) => goStep(e.detail)
    window.addEventListener('jg:service', onGo)
    return () => window.removeEventListener('jg:service', onGo)
  }, [])

  return (
    <section id="services" data-tone="dark" aria-labelledby="services-title" className="relative">
      <div id="pin" ref={pinRef} style={{ height: `calc(${N} * 85svh + 100svh)` }}>
        <div ref={stageRef}
          className={`sticky top-0 grid h-svh content-center justify-items-center gap-[clamp(12px,2vh,18px)] px-4 pt-[76px] pb-4 ${shortScreen}:gap-2.5 ${shortScreen}:pt-[70px] ${shortScreen}:pb-2.5`}>
          <h2 id="services-title" className={`text-center text-[clamp(24px,4vw,46px)] ${shortScreen}:text-[clamp(20px,3.8vw,28px)]`}>
            Seven services, one trusted workshop
          </h2>

          <div role="group" aria-label="Service diagram"
            className={`relative aspect-[2.65] w-[min(100%,860px,118svh)] ${shortScreen}:w-[min(100%,max(280px,90svh))]`}>
            <picture>
              <source srcSet={withBase('/img/red-sedan.webp')} type="image/webp" />
              <img src={withBase('/img/red-sedan.png')} alt="Side view of a red sedan" width="1600" height="533" loading="lazy"
                className="absolute top-[4%] left-0 h-auto w-full" />
            </picture>

            <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {SERVICES.map((s, i) => (
                <line key={s.k} x1={s.x} y1={s.y} x2={s.tx} y2={s.ty} vectorEffect="non-scaling-stroke"
                  stroke={i === active ? '#fff' : '#ffffff70'} strokeWidth={i === active ? 1.5 : 1}
                  strokeDasharray={i === active ? undefined : '3 3'} className="transition-[stroke] duration-300" />
              ))}
            </svg>

            {SERVICES.map((s, i) => (
              <button key={s.k} type="button" onClick={() => goStep(i)}
                aria-label={s.t} aria-controls="story" aria-current={i === active}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                className="group absolute grid size-11 -translate-1/2 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-white">
                <Icon name={s.icon}
                  className={`size-8! rounded-full border p-1.5 transition duration-300 max-sm:size-7! max-sm:p-[5px]
                    ${i === active
                      ? 'border-white bg-brand-dark shadow-[0_0_0_4px_#e8405859]'
                      : 'border-white/65 bg-[#151518] group-hover:border-white group-focus-visible:border-white'}`} />
              </button>
            ))}
          </div>

          <div id="story" className="grid w-[min(100%,550px)]">
            {SERVICES.map((s, i) => (
              <div key={s.k} aria-hidden={i !== active}
                className={`col-start-1 row-start-1 grid grid-cols-[minmax(0,1fr)_auto] content-start items-center gap-x-4 gap-y-2 rounded-[18px] border border-line bg-card p-[clamp(14px,2.3vw,24px)] text-left transition duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${shortScreen}:p-3
                  ${i === active ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'}`}>
                <h3 className="text-[clamp(18px,2.5vw,24px)] text-wrap">{s.t}</h3>
                <Icon name={s.icon} className="size-9! rounded-[10px] bg-brand-dark p-2 text-white" />
                <p className="col-span-2 m-0 leading-normal text-mute">
                  {s.lines.map((l, j) => <span key={j} className="block">{l}</span>)}
                </p>
                <a href={servicePath(s)} tabIndex={i === active ? 0 : -1}
                  className="col-span-2 mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand no-underline hover:gap-2.5 transition-all">
                  Learn more <Icon name="arrow" className="size-4!" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
