import { Icon } from '../../common/Icon.jsx'
import { Band, btn, Wrap } from '../../common/ui.jsx'
import { CONTACT, tel, withBase } from '../../../data.js'

// Black call-to-action panel with full contact details and a photo.
export default function VisitUs({
  bookHref,
  title = 'Bring your car to Al Jerf Industrial 3',
  text = "Book online and we'll confirm your slot by phone, or call us any time on the 24-hour breakdown line.",
  image = withBase('/img/best-american-cars-repairs-1.jpg'),
  alt = 'Janatha Garage workshop front in Al Jerf Industrial 3, Ajman',
}) {
  return (
    <Band data-tone="light">
      <Wrap>
        <div data-a="zoom" className="grid overflow-hidden rounded-[clamp(20px,2.6vw,36px)] bg-blk text-white lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="p-[clamp(26px,4vw,56px)]">
            <span className="mb-3.5 inline-flex items-center gap-2.5 font-semibold text-brand before:h-0.5 before:w-7 before:bg-current">Visit us</span>
            <h2>{title}</h2>
            <p className="mt-5 text-[#b9bcc2]">{text}</p>
            <ul className="m-0 mt-6 grid list-none gap-3 p-0 text-[15px]">
              <li className="flex gap-3"><Icon name="pin" className="text-brand" /><a className="no-underline hover:text-brand" href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">{CONTACT.address} · {CONTACT.plusCode}</a></li>
              <li className="flex gap-3"><Icon name="clock" className="text-brand" />{CONTACT.hours} · Friday closed</li>
              <li className="flex gap-3"><Icon name="phone" className="text-brand" />
                <span>{CONTACT.phones.map((p, i) => (
                  <a key={p} className="no-underline hover:text-brand" href={tel(p)}>{p}{i < CONTACT.phones.length - 1 ? ' · ' : ''}</a>
                ))}</span>
              </li>
              <li className="flex gap-3"><Icon name="mail" className="text-brand" /><a className="no-underline hover:text-brand" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${btn.red} w-auto!`} href={bookHref}>Book appointment <Icon name="arrow" /></a>
              <a className={btn.ghost} href={tel(CONTACT.breakdown)}>24h breakdown</a>
            </div>
          </div>
          <div className="relative min-h-[280px]">
            <img src={image} alt={alt} width="1500" height="1001" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
        </div>
      </Wrap>
    </Band>
  )
}
