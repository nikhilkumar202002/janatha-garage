import { CONTACT, tel } from '../../data.js'

export default function TopBar() {
  return (
    <div className="bg-blk px-[max(5vw,16px)] py-2 text-sm text-[#c9ccd1]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-x-6 gap-y-1.5">
        <span>Sat – Thu <b className="font-semibold text-white">9:00 AM – 10:00 PM</b> · Friday closed</span>
        <span>24-hour breakdown service: <a className="whitespace-nowrap text-white no-underline" href={tel(CONTACT.breakdown)}>{CONTACT.breakdown}</a></span>
      </div>
    </div>
  )
}
