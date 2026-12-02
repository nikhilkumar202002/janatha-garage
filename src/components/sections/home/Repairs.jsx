import { REPAIRS } from '../../../data.js'
import { Band, SectionHead, Wrap } from '../../common/ui.jsx'

/* ---------- Repair list ---------- */
export default function Repairs() {
  return (
    <Band id="repairs" data-tone="light" className="pt-0!">
      <Wrap>
        <SectionHead kick="Repair services that we offer" title="Full front-end mechanical repairs for all makes and models" note="Struts, shocks, tie rod ends, ball joints, springs and much more." />
        <ul className="mt-9 list-none columns-[3_220px] gap-7 p-0" data-a="up">
          {REPAIRS.map((r) => (
            <li key={r} className="flex break-inside-avoid gap-2.5 border-b border-line py-2.5 before:mt-[9px] before:size-2 before:flex-none before:rounded-sm before:bg-brand before:content-['']">{r}</li>
          ))}
        </ul>
      </Wrap>
    </Band>
  )
}
