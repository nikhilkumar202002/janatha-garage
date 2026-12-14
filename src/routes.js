import { PATHS } from './data.js'

// Pages with their own booking form scroll to it; every other page links to the one on Contacts.
const HAS_BOOKING = (page) => page === 'home' || page === 'contacts' || String(page).startsWith('service:')

export const bookLink = (page, serviceKey) => {
  if (HAS_BOOKING(page)) return '#book'
  return `${PATHS.contacts}${serviceKey ? `?service=${serviceKey}` : ''}#book`
}

// Service key passed in the URL (?service=battery), used to preselect the booking form.
export const serviceFromUrl = () => {
  try { return new URLSearchParams(window.location.search).get('service') || '' } catch { return '' }
}
