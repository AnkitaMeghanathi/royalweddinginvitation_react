import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Languages, Menu, Music2, VolumeX, X } from 'lucide-react'
import { weddingData } from '../data/weddingData'

export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar({ language, setLanguage, t, musicPlaying, onToggleMusic }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    scrollToSection(id)
  }

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="navbar-brand"
          aria-label="The Royal Wedding Chronicles Home"
        >
          <span className="brand-monogram">{weddingData.monogram}</span>
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="nav-pill-btn"
            onClick={onToggleMusic}
            aria-label={musicPlaying ? t.musicPause : t.musicPlay}
            title={musicPlaying ? t.musicPause : t.musicPlay}
          >
            {musicPlaying ? <VolumeX size={15} /> : <Music2 size={15} />}
            <span className="pill-label hide-sm">{musicPlaying ? t.musicPause : t.musicPlay}</span>
          </button>

          <button
            type="button"
            className="nav-pill-btn lang-btn"
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            aria-label="Switch Language"
          >
            <Languages size={15} />
            <span>{t.langToggle}</span>
          </button>

          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {t.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="mobile-drawer-link"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
