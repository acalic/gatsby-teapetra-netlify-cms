import React, { useEffect, useState } from 'react'
import Helmet from 'react-helmet'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import './all.sass'
import useSiteMetadata from './SiteMetadata'

import appleTouchIcon from "../img/apple-touch-icon.png"
import favicon16 from "../img/favicon-16x16.png"
import favicon32 from "../img/favicon-32x32.png"

const ScrollUpButton = () => {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  if (!visible) return null
  return (
    <button type="button" className="btn-scrolltop" aria-label="Back to top"
      title="Back to top" onClick={() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

const TemplateWrapper = ({ children, isHome }) => {
  const { title, description } = useSiteMetadata()

  return (
    <div>
      <Helmet>
        <html lang="en" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex, nofollow" />

        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={appleTouchIcon}
        />
        <link
          rel="icon"
          type="image/png"
          href={favicon32}
          sizes="32x32"
        />
        <link
          rel="icon"
          type="image/png"
          href={favicon16}
          sizes="16x16"
        />

        {/* <link
          rel="mask-icon"
          href="/img/safari-pinned-tab.svg"
          color="#ff4400"
        /> */}

        <meta name="theme-color" content="#fff" />
        <link rel="preconnect" href="https://res.cloudinary.com" />

        <meta property="og:type" content="business.business" />
        <meta property="og:title" content={title} />
        <meta property="og:url" content="/" />
        <meta property="og:image" content="/img/og-image.jpg" />
      </Helmet>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar isHome={isHome}/>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
      <ScrollUpButton />
    </div>
  )
}

export default TemplateWrapper
