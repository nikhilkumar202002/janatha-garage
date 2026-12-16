import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import { CONTACT, tel } from '../../data.js'

const social = (name) => CONTACT.social.find(([n]) => n === name)?.[2]

const LINKS = [
  { label: 'Call us', href: tel(CONTACT.main), Icon: FaPhone, bg: 'bg-brand' },
  { label: 'WhatsApp', href: 'https://wa.me/' + CONTACT.main.replace(/\D/g, ''), Icon: FaWhatsapp, bg: 'bg-[#25D366]', ext: true },
  { label: 'Facebook', href: social('Facebook'), Icon: FaFacebookF, bg: 'bg-[#1877F2]', ext: true },
  { label: 'Instagram', href: social('Instagram'), Icon: FaInstagram, bg: 'bg-[linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)]', ext: true },
  { label: 'LinkedIn', href: social('LinkedIn'), Icon: FaLinkedinIn, bg: 'bg-[#0A66C2]', ext: true },
]

// Floating contact icons (shown/hidden by useSiteEffects via data-show).
export default function Fab() {
  return (
    <div id="fab" data-show="false"
      className="fixed right-[18px] bottom-[18px] z-40 flex translate-x-[90px] flex-col gap-2.5 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] data-[show=true]:translate-x-0">
      {LINKS.map(({ label, href, Icon, bg, ext }) => (
        <a key={label} href={href} aria-label={label} title={label}
          {...(ext && { target: '_blank', rel: 'noopener noreferrer' })}
          className={`grid h-12 w-12 place-items-center rounded-full text-[20px] text-white no-underline shadow-[0_10px_24px_-10px_rgba(0,0,0,.6)] transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 ${bg}`}>
          <Icon />
        </a>
      ))}
    </div>
  )
}
