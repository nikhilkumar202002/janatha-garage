import React from 'react'
import { createRoot } from 'react-dom/client'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ServicePage from './pages/ServicePage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ContactsPage from './pages/ContactsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import './index.css'

// Every HTML file loads this one script. <div id="root" data-page="..."> says which page to show;
// service pages also set data-service="<key>" (see SERVICES in src/data.js).
const PAGES = {
  home: HomePage,
  about: AboutPage,
  services: ServicesPage,
  service: ServicePage,
  gallery: GalleryPage,
  blog: BlogPage,
  contacts: ContactsPage,
  404: NotFoundPage,
}

const root = document.getElementById('root')
const Page = PAGES[root.dataset.page] || NotFoundPage

createRoot(root).render(
  <React.StrictMode>
    <Page serviceKey={root.dataset.service} />
  </React.StrictMode>
)
