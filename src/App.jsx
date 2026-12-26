import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Subscription from './pages/Subscription.jsx'
import Contact from './pages/Contact.jsx'
import Blogs from './pages/Blogs.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import NotFound from './pages/NotFound.jsx'
import LegalPage from './pages/LegalPage.jsx'
import OurDoctors from './pages/OurDoctors.jsx'
import Footer from './components/Footer.jsx'
import FloatingActions from './components/common/FloatingActions.jsx'
import { captureAttribution } from './utils/attribution.js'
import { installWhatsappTracking } from './utils/tracking.js'

// Handles both "scroll to top on route change" and "scroll to the target
// section when a link carries a hash" (e.g. Navbar's Clinical Team link,
// which can point at a section such as /#wellness from anywhere in the site).
function ScrollToTop() {
  const { pathname, hash, search } = useLocation()

  // Keep ad click IDs and UTM tags from any landing page for the lead form.
  useEffect(() => {
    captureAttribution(search)
  }, [search])

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const scrollToTarget = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      // Give the destination page a render tick before locating the element.
      requestAnimationFrame(scrollToTarget)
    } else {
      window.scrollTo({ top: 0, left: 0 })
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  useEffect(() => installWhatsappTracking(), [])

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceSlug" element={<Services />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogDetail />} />
          <Route path="/our-doctors" element={<OurDoctors />} />
          <Route path="/privacy" element={<LegalPage page="privacy" />} />
          <Route path="/terms" element={<LegalPage page="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
