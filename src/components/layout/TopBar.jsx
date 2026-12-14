import { CONTACT, tel } from '../../data.js'

export default function TopBar() {
  return (
    <div className="bg-blk py-2 text-sm text-[#c9ccd1]">
      {/* Same width and side padding as the header nav, so both edges line up. */}
      <div className="mx-auto flex max-w-[calc(1240px+10vw)] flex-wrap justify-between gap-x-6 gap-y-1.5 px-[max(5vw,16px)] lg:max-w-none lg:px-[95px]">
        <span>Sat – Thu <b className="font-semibold text-white">9:00 AM – 10:00 PM</b> · Friday closed</span>
        <span>24-hour breakdown service: <a className="whitespace-nowrap text-white no-underline" href={tel(CONTACT.breakdown)}>{CONTACT.breakdown}</a></span>
      </div>
    </div>
  )
}
