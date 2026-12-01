import React from 'react'
import { weddingData } from '../data/weddingData'
import { LotusDivider } from './RoyalDecor'
import { scrollToSection } from './Navbar'

export default function Footer({ language, t }) {
  return (
    <footer id="final-invitation" className="storybook-footer">
      <div className="container footer-content" data-reveal>
        <span className="section-eyebrow">{t.footer.eyebrow}</span>
        <LotusDivider />

        <blockquote className="storybook-footer-quote">{t.footer.quote}</blockquote>

        <div className="storybook-footer-names">
          <span>{weddingData.bride.name}</span>
          <em>&amp;</em>
          <span>{weddingData.groom.name}</span>
        </div>

        <p className="storybook-footer-date">
          {weddingData.date[language]} · {weddingData.venue.name[language]}
        </p>

        <nav className="storybook-footer-nav" aria-label="Footer Navigation">
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(item.id)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="storybook-footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>{weddingData.contactPhone}</span>
        </div>
      </div>
    </footer>
  )
}
