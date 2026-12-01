import React from 'react'
import { ExternalLink, MapPin, Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { SectionHeader } from './RoyalDecor'

export default function Venue({ language, t }) {
  const { venue } = weddingData

  return (
    <section id="venue" className="venue-map-section section-spacing">
      <div className="container">
        <SectionHeader
          eyebrow={t.venue.eyebrow}
          title={t.venue.heading}
          subtitle={venue.description[language]}
        />

        <div className="venue-split-grid" data-reveal>
          {/* Left: Embedded Interactive Google Map with Open in Google Maps pill */}
          <div className="venue-map-card">
            <iframe
              title={venue.name[language]}
              src={weddingData.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="venue-map-iframe"
            />
            <a
              href={venue.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="map-pill-btn"
            >
              <MapPin size={14} />
              <span>{t.venue.cta}</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Right: Palace Venue Details & Ceremony Locations */}
          <div className="venue-info-panel">
            <h3 className="venue-panel-name">{venue.name[language]}</h3>
            <p className="venue-panel-address">
              <MapPin size={15} />
              <span>{venue.address[language]}</span>
            </p>

            <div className="venue-location-pills">
              {weddingData.events.map((ev) => (
                <div key={ev.id} className="location-pill-row">
                  <strong>{ev.title[language]}</strong>
                  <span>{ev.venue[language]} · {ev.date[language]}</span>
                </div>
              ))}
            </div>

            <ul className="venue-highlight-checks">
              {venue.highlights[language].map((item) => (
                <li key={item}>
                  <Sparkles size={13} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
