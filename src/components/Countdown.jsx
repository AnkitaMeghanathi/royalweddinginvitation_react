import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import { RoyalImage } from './RoyalDecor'

function getTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now()
  if (Number.isNaN(diff) || diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  return {
    completed: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function FlipNumber3D({ value }) {
  const padded = String(value).padStart(2, '0')
  return (
    <div className="countdown-3d-digit-wrap">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={padded}
          className="countdown-value-cream"
          initial={{ opacity: 0, y: -12, rotateX: 50 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, y: 12, rotateX: -50 }}
          transition={{ duration: 0.34, ease: 'easeOut' }}
        >
          {padded}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export default function Countdown({ language, t }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(weddingData.weddingDateISO))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingData.weddingDateISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const units = [
    { key: 'days', value: timeLeft.days, label: t.countdown.days },
    { key: 'hours', value: timeLeft.hours, label: t.countdown.hours },
    { key: 'minutes', value: timeLeft.minutes, label: t.countdown.minutes },
    { key: 'seconds', value: timeLeft.seconds, label: t.countdown.seconds },
  ]

  return (
    <section id="countdown" className="countdown-lotus-finale">
      {/* Flowering Pink Rose & Foliage Side Arches (matching 00:22 in video) */}
      <div className="countdown-header-stage">
        <div className="floral-arch-side left" aria-hidden="true" />
        <div className="floral-arch-side right" aria-hidden="true" />

        <div className="container narrow-container countdown-copy-z">
          <span className="section-eyebrow">{t.countdown.eyebrow}</span>
          <h2 className="countdown-serif-title">
            {language === 'hi' ? 'शुभ घड़ी की प्रतीक्षा प्रारंभ' : 'The countdown begins'}
          </h2>
          <p className="countdown-family-sub">
            {language === 'hi'
              ? 'हमारे परिवार आपके साथ इस पावन दिन का जश्न मनाने के लिए उत्साहित हैं।'
              : 'Our families are excited to welcome you in celebrating one of the happiest days of our lives.'}
          </p>

          {timeLeft.completed ? (
            <p className="countdown-completed-cream">{t.countdown.completed}</p>
          ) : (
            <div className="countdown-cream-grid" data-reveal>
              {units.map((unit) => (
                <div className="countdown-cream-unit" key={unit.key}>
                  <FlipNumber3D value={unit.value} />
                  <span className="countdown-cream-label">{unit.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Uploaded Royal Elephant & Blooming Lotus Pond Wedding Scene */}
      <div className="elephant-pond-panorama" data-reveal>
        <RoyalImage
          src={weddingData.elephantLotusImage}
          fallback={weddingData.heroImage}
          alt="Ceremonial royal elephant holding a pink lotus beside the palace wedding pavilion and lotus pond"
          className="elephant-pond-photo"
        />
      </div>
    </section>
  )
}
