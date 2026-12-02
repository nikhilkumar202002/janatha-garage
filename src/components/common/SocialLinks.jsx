import { CONTACT } from '../../data.js'

const social = 'grid size-11 place-items-center rounded-full border border-[#2a2b30] text-sm font-semibold text-white no-underline hover:border-brand hover:bg-brand'

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex gap-2.5 ${className}`}>
      {CONTACT.social.map(([name, short, url]) => (
        <a key={name} className={social} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>{short}</a>
      ))}
    </div>
  )
}
