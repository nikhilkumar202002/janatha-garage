import { Icon } from '../../common/Icon.jsx'
import Photo from '../../common/Photo.jsx'
import { Band, SectionHead, twoCol, Wrap } from '../../common/ui.jsx'
import { ADVANTAGES, FEATURES, withBase } from '../../../data.js'

/* ---------- Advantages ---------- */
export default function Advantages() {
  return (
    <Band id="advantages" data-tone="light">
      <Wrap>
        <SectionHead kick="Advantages" title="Why drivers choose us" />
        <div className={`${twoCol} mt-10 lg:grid-cols-2`}>
          <div className="grid gap-3.5">
            {ADVANTAGES.map(([ic, t, d], i) => (
              <div key={t} data-a="left" style={{ '--d': `${i * 0.08}s` }} className="flex gap-[18px] rounded-[18px] bg-card p-[22px]">
                <Icon name={ic} className="size-[30px]! text-brand" />
                <span><h3 className="mb-1">{t}</h3><p className="m-0 text-mute">{d}</p></span>
              </div>
            ))}
          </div>
          <div className="grid grid-rows-[auto_minmax(clamp(190px,18vw,230px),1fr)] gap-3.5">
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2" data-a="up">
              {FEATURES.map(([ic, t]) => (
                <li key={t} className="flex items-center gap-3 rounded-[14px] border border-line p-4 font-medium">
                  <Icon name={ic} className="text-brand" />{t}
                </li>
              ))}
            </ul>
            <Photo src={withBase('/img/tyre-inspection.jpg')} alt="Technician inspecting a tyre with a customer" />
          </div>
        </div>
      </Wrap>
    </Band>
  )
}
