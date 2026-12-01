import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { PinkLotusMotif } from './StorybookScenes'
import { RoyalImage, SectionHeader } from './RoyalDecor'

export default function Events({ language, t }) {
  const [selectedId, setSelectedId] = useState(weddingData.events[0].id)
  const selectedEvent = weddingData.events.find((e) => e.id === selectedId) || weddingData.events[0]

  return (
    <section id="events" className="timeline-medallion-section section-spacing">
      <div className="container">
        <SectionHeader
          eyebrow={t.events.eyebrow}
          title={t.events.heading}
          subtitle={t.events.lead}
        />

        {/* Horizontal row of 5 scalloped cream-and-gold medallion arches (like 00:12 in reference video) */}
        <div className="medallion-row" role="tablist" aria-label={t.events.heading}>
          {weddingData.events.map((ev, idx) => {
            const active = ev.id === selectedId
            return (
              <button
                key={ev.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`medallion-arch-btn ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedId(ev.id)}
              >
                <span className="medallion-num">0{idx + 1}</span>
                <strong className="medallion-title">{ev.title[language]}</strong>
                <span className="medallion-date">{ev.date[language]}</span>
                <span className="medallion-time">{ev.time[language]}</span>
              </button>
            )
          })}
        </div>

        <div className="medallion-lotus-center">
          <PinkLotusMotif size={58} />
        </div>

        {/* Selected Ceremony Spotlight Scene */}
        <AnimatePresence mode="wait">
          <motion.article
            key={selectedEvent.id}
            className={`event-spotlight-panel ${selectedEvent.theme}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <div className="event-spotlight-media">
              <div className="event-photo-frame">
                <RoyalImage
                  src={selectedEvent.image}
                  alt={selectedEvent.title[language]}
                  className="event-photo"
                />
              </div>
            </div>

            <div className="event-spotlight-copy">
              <div className="event-motif-row">
                <Sparkles size={14} />
                <span>{selectedEvent.date[language]}</span>
              </div>
              <h3>{selectedEvent.title[language]}</h3>
              <p className="event-description">{selectedEvent.description[language]}</p>

              <dl className="event-meta-list">
                <div>
                  <dt><Calendar size={14} /> {t.events.dateLabel}</dt>
                  <dd>{selectedEvent.date[language]}</dd>
                </div>
                <div>
                  <dt><Clock size={14} /> {t.events.timeLabel}</dt>
                  <dd>{selectedEvent.time[language]}</dd>
                </div>
                <div>
                  <dt><MapPin size={14} /> {t.events.venueLabel}</dt>
                  <dd>{selectedEvent.venue[language]}</dd>
                </div>
                <div>
                  <dt><Sparkles size={14} /> {t.events.attireLabel}</dt>
                  <dd>{selectedEvent.dress[language]}</dd>
                </div>
              </dl>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
