import { withBase } from '../../../data.js'



/* ---------- Brand tapes ---------- */
function TapeRow() {
  return Array.from({ length: 12 }, (_, i) => (
    <span key={i} className="contents">
      <span>JANATHA GARAGE</span><img src={withBase('/img/mark.png')} alt="" className="size-[26px]" />
      <span>AJMAN</span><img src={withBase('/img/mark.png')} alt="" className="size-[26px]" />
    </span>
  ))
}

export default function Tapes() {
  const tape = 'absolute -inset-x-[5%] top-1/2 flex overflow-hidden border-y shadow-[0_10px_30px_-12px_rgba(0,0,0,.35)]'
  const row = 'flex w-max flex-none items-center gap-9 px-[18px] py-3.5 text-[15px] font-extrabold tracking-[.06em] whitespace-nowrap [font-stretch:125%]'
  return (
    <div className="relative -my-5 h-[clamp(150px,16vw,210px)] overflow-hidden" aria-hidden="true">
      <div className={`${tape} -translate-y-[70%] -rotate-3 border-[#d8d8dc] bg-white text-blk`}>
        <div className={`${row} animate-tape`}><TapeRow /></div>
      </div>
      <div className={`${tape} -translate-y-[10%] rotate-[2.2deg] border-brand-dark bg-brand text-white [&_img]:rounded-full [&_img]:bg-white [&_img]:p-0.5`}>
        <div className={`${row} animate-tape-rev`}><TapeRow /></div>
      </div>
    </div>
  )
}
