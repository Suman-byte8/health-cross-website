import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pre-rendered pages (scripts/prerender.mjs) already hold the page's HTML:
// React takes it over in place. The dev server's empty page, and the 404 page
// (served for many different URLs, so its HTML can't match every one), are
// rendered fresh instead.
if (container.hasChildNodes() && !container.hasAttribute('data-not-found')) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
