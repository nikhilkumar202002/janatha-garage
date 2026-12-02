import TopBar from './components/layout/TopBar.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Fab from './components/layout/Fab.jsx'
import Home from './pages/Home.jsx'
import useSiteEffects from './hooks/useSiteEffects.js'

export default function App() {
  useSiteEffects()

  return (
    <>
      <div id="prog" className="fixed top-0 left-0 z-[60] h-[3px] w-full origin-left bg-brand" style={{ transform: 'scaleX(0)' }} />
      <TopBar />
      <Header />
      <Home />
      <Footer />
      <Fab />
    </>
  )
}
