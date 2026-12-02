import { CONTACT, tel } from '../../data.js'
import { Icon } from '../common/Icon.jsx'


// Floating 24h breakdown call button (shown/hidden by useSiteEffects via data-show).
export default function Fab() {
  return (
    <a id="fab" data-show="false" href={tel(CONTACT.breakdown)}
      className="fixed right-[18px] bottom-[18px] z-40 flex translate-y-[120px] items-center gap-2.5 rounded-full bg-brand px-[18px] py-3 font-semibold text-white no-underline shadow-[0_14px_30px_-12px_rgba(232,64,88,.8)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] data-[show=true]:translate-y-0">
      <Icon name="phone" />24h breakdown
    </a>
  )
}
