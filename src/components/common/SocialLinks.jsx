import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import { CONTACT } from '../../data.js'

const social = 'grid size-11 place-items-center rounded-full border border-[#2a2b30] text-white no-underline transition-colors hover:border-brand hover:bg-brand'

// Brand icon for each network, keyed by its name in CONTACT.social.
const ICONS = { Facebook: FaFacebookF, Instagram: FaInstagram, LinkedIn: FaLinkedinIn }

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex gap-2.5 ${className}`}>
      {CONTACT.social.map(([name, short, url]) => {
        const Brand = ICONS[name]
        return (
          <a key={name} className={social} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
            {Brand ? <Brand className="size-[18px]" aria-hidden="true" /> : <span className="text-sm font-semibold">{short}</span>}
          </a>
        )
      })}
    </div>
  )
}
