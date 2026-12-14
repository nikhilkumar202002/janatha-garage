import { CONTACT } from '../../data.js'

// Forms have no backend yet: we prepare an email the visitor can send.
// Swap this for a call to your booking API or WhatsApp when ready.
export const mailtoLink = (svc, body) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent('Service request: ' + svc)}&body=${encodeURIComponent(body)}`

export function RequestReady({ msg, dark = false }) {
  if (!msg) return null
  const cls = dark
    ? 'mt-3 rounded-xl border border-brand/40 bg-brand/15 px-3.5 py-3 text-sm text-white [&_a]:text-[#ff8a9c]'
    : 'mt-3 rounded-xl bg-[#fdecef] px-3.5 py-3 text-sm text-blk [&_a]:text-brand-dark'
  return (
    <div className={cls} role="status">
      {msg.error ? msg.error : (
        <><b>Thanks, {msg.name}.</b> Your request for <b>{msg.svc}</b> is ready. <a className="font-semibold" href={msg.href}>Send it by email</a> or call {CONTACT.phones[0]} to confirm straight away.</>
      )}
    </div>
  )
}

// Small helper for controlled forms with required fields.
export function validate(values, required) {
  const errors = {}
  required.forEach((k) => { errors[k] = !String(values[k] || '').trim() })
  return { errors, ok: !required.some((k) => errors[k]) }
}

export const today = () => new Date().toISOString().slice(0, 10)
