import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { RoyalImage } from './RoyalDecor'

const ARC_SLOTS = [
  { angle: -18, y: 42, z: 1 },
  { angle: -9, y: 12, z: 2 },
  { angle: 0, y: 0, z: 3 },
  { angle: 9, y: 12, z: 2 },
  { angle: 18, y: 42, z: 1 },
]

export default function Gallery({ language, t }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const [arcOffset, setArcOffset] = useState(0)
  const items = weddingData.gallery

  const visibleArcItems = ARC_SLOTS.map((slot, i) => {
    const itemIdx = (arcOffset + i) % items.length
    return { ...slot, item: items[itemIdx], itemIdx }
  })

  const stepLightbox = (delta) => {
    setActiveIndex((prev) => (prev === null ? null : (prev + delta + items.length) % items.length))
  }

  useEffect(() => {
    if (activeIndex === null) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') stepLightbox(1)
      if (e.key === 'ArrowLeft') stepLightbox(-1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, items.length])

  return (
    <section id="gallery" className="fanned-gallery-section">
      {/* Curved 3D Fanned Photo Arc ("Almost time to celebrate" — matching 00:17 in video) */}
      <div className="container arc-stage-container">
        <div className="arc-fan-grid" data-reveal>
          {visibleArcItems.map(({ angle, y, z, item, itemIdx }) => (
            <motion.button
              key={item.id}
              type="button"
              className="arc-photo-card"
              onClick={() => setActiveIndex(itemIdx)}
              aria-label={item.caption[language]}
              style={{
                '--arc-rot': `${angle}deg`,
                '--arc-y': `${y}px`,
                zIndex: z,
              }}
              whileHover={{ y: -16, scale: 1.06, zIndex: 10 }}
              transition={{ duration: 0.3 }}
            >
              <RoyalImage
                src={item.src}
                fallback={item.fallback}
                alt={item.caption[language]}
                className="arc-photo-img"
              />
              <span className="arc-card-badge" aria-hidden="true">
                <Expand size={12} />
              </span>
            </motion.button>
          ))}
        </div>

        <div className="arc-caption-block" data-reveal>
          <span className="section-eyebrow">{t.gallery.eyebrow}</span>
          <h2 className="arc-headline">
            {language === 'hi' ? 'उत्सव की घड़ी निकट है' : 'Almost time to celebrate'}
          </h2>
          <p className="arc-subtext">{t.gallery.lead}</p>

          <div className="arc-controls">
            <button
              type="button"
              className="arc-step-btn"
              onClick={() => setArcOffset((prev) => (prev - 1 + items.length) % items.length)}
              aria-label={t.gallery.prev}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="royal-btn-outline"
              onClick={() => setActiveIndex(0)}
            >
              <Images size={15} />
              <span>{language === 'hi' ? 'सभी 12 स्मृतियाँ देखें' : `View All ${items.length} Memories`}</span>
            </button>
            <button
              type="button"
              className="arc-step-btn"
              onClick={() => setArcOffset((prev) => (prev + 1) % items.length)}
              aria-label={t.gallery.next}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Full-bleed Celebration Highlight Banner ("Looking forward to see you" — 00:18 in video) */}
      <div className="celebration-highlight-banner">
        <RoyalImage
          src={weddingData.highlightBannerImage}
          fallback={weddingData.heroImage}
          alt="Couple celebration with rose petals"
          className="highlight-banner-img"
        />
        <div className="highlight-banner-fade" aria-hidden="true" />
        <motion.div
          className="highlight-banner-caption"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p>{language === 'hi' ? 'आपके स्वागत की प्रतीक्षा में' : 'Looking forward to see you'}</p>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={items[activeIndex].caption[language]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              className="lightbox-btn lightbox-close"
              onClick={() => setActiveIndex(null)}
              aria-label={t.gallery.close}
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lightbox-btn lightbox-prev"
              onClick={(e) => {
                e.stopPropagation()
                stepLightbox(-1)
              }}
              aria-label={t.gallery.prev}
            >
              <ChevronLeft size={22} />
            </button>

            <motion.figure
              key={items[activeIndex].id}
              className="lightbox-figure"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <RoyalImage
                src={items[activeIndex].src}
                fallback={items[activeIndex].fallback}
                alt={items[activeIndex].caption[language]}
                className="lightbox-img"
                eager
              />
              <figcaption>
                <span>{items[activeIndex].category[language]}</span>
                <strong>{items[activeIndex].caption[language]}</strong>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              className="lightbox-btn lightbox-next"
              onClick={(e) => {
                e.stopPropagation()
                stepLightbox(1)
              }}
              aria-label={t.gallery.next}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
