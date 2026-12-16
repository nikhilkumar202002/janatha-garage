import Fab from './Fab.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import TopBar from './TopBar.jsx'
import useSiteEffects from '../../hooks/useSiteEffects.js'

// Shared page frame: icons, progress bar, top bar, header, footer, floating contact icons.
// page: unique page key (e.g. "home", "service:oil"); section: which menu item to highlight.
export default function Layout({ page, section, children }) {
  useSiteEffects()
  return (
    <>
      <div id="prog" className="fixed top-0 left-0 z-[60] h-[3px] w-full origin-left bg-brand" style={{ transform: 'scaleX(0)' }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-blk">Skip to content</a>
      <TopBar />
      <Header page={page} section={section} />
      <main id="main">{children}</main>
      <Footer />
      <Fab />
    </>
  )
}
