import React, { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { PinkLotusMotif } from './StorybookScenes'
import { RoyalImage, SectionHeader } from './RoyalDecor'

gsap.registerPlugin(ScrollTrigger)

const AMBIENT_PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 8.1) % 88)}%`,
  delay: `${(i * -0.85).toFixed(2)}s`,
  duration: `${9.5 + (i % 5) * 1.1}s`,
  isGold: i % 3 === 0,
}))

export default function Events({ language, t }) {
  const [selectedId, setSelectedId] = useState(weddingData.events[0].id)
  const [settled, setSettled] = useState(false)

  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const ghostSlotRefs = useRef([])
  const cardRefs = useRef([])
  const glowRef = useRef(null)

  const events = weddingData.events
  const selectedEvent = events.find((e) => e.id === selectedId) || events[0]
  const spotlightRef = useRef(null)

  const handleSelectEvent = (id) => {
    setSelectedId(id)
    if (window.innerWidth <= 900 && spotlightRef.current) {
      spotlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  useLayoutEffect(() => {
    const stageEl = stageRef.current
    const sectionEl = sectionRef.current
    if (!stageEl || !sectionEl) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setSettled(true)
      return undefined
    }

    const ctx = gsap.context(() => {
      const stageW = stageEl.clientWidth || window.innerWidth
      const stageH = stageEl.clientHeight || 280

      const slotTargets = events.map((_, idx) => {
        const ghost = ghostSlotRefs.current[idx]
        if (!ghost) {
          return { x: idx * 180, y: 0, w: 170, h: 175 }
        }
        return {
          x: ghost.offsetLeft,
          y: ghost.offsetTop,
          w: ghost.offsetWidth,
          h: ghost.offsetHeight,
        }
      })

      const sampleW = slotTargets[0]?.w || 180
      const sampleH = slotTargets[0]?.h || 170
      const centerX = stageW / 2 - sampleW / 2
      const centerY = Math.max(24, stageH / 2 - sampleH / 2)

      // Keep circular orbit cleanly inside the stage so zero horizontal overflow occurs
      const orbitRx = Math.min(stageW * 0.3, 255)
      const orbitRy = Math.min(Math.max(stageH * 0.32, 68), 105)

      // PHASE 0: Hide all 5 cards at the center before section enters viewport
      events.forEach((_, idx) => {
        const card = cardRefs.current[idx]
        if (!card) return
        gsap.set(card, {
          position: 'absolute',
          left: 0,
          top: 0,
          width: slotTargets[idx].w,
          x: centerX,
          y: centerY,
          scale: 0.34,
          opacity: 0,
          rotation: (idx - 2) * 14,
          rotateX: 14,
          rotateY: (idx - 2) * 18,
          zIndex: idx + 1,
        })
      })

      if (glowRef.current) {
        gsap.set(glowRef.current, { opacity: 0, scale: 0.6 })
      }

      const orbitState = {
        angle: 0,
        radiusFactor: 0,
        opacity: 0,
        baseScale: 0.45,
      }

      const renderOrbit = () => {
        const curRx = orbitRx * orbitState.radiusFactor
        const curRy = orbitRy * orbitState.radiusFactor

        events.forEach((_, idx) => {
          const card = cardRefs.current[idx]
          if (!card) return
          const theta = orbitState.angle + (idx * Math.PI * 2) / events.length
          const depth = Math.sin(theta) // -1 back .. +1 front
          const ox = centerX + Math.cos(theta) * curRx
          const oy = centerY + Math.sin(theta) * curRy
          const depthScale = orbitState.baseScale * (0.78 + (depth + 1) * 0.16)

          gsap.set(card, {
            x: ox,
            y: oy,
            scale: depthScale,
            opacity: orbitState.opacity,
            rotateY: Math.cos(theta) * 24,
            rotateX: -depth * 10,
            rotation: Math.sin(theta + idx * 0.6) * 7,
            zIndex: Math.round((depth + 1) * 10) + 4,
          })
        })
      }

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          events.forEach((_, idx) => {
            const card = cardRefs.current[idx]
            if (card) gsap.set(card, { clearProps: 'all' })
          })
          setSettled(true)
          window.requestAnimationFrame(() => ScrollTrigger.refresh())
        },
      })

      // PHASE 1: Golden glow awakens & cards expand into 360° circular 3D orbit (2.5 rotations)
      if (glowRef.current) {
        tl.to(glowRef.current, { opacity: 0.95, scale: 1.05, duration: 0.9, ease: 'power2.out' }, 0)
      }

      tl.to(
        orbitState,
        {
          radiusFactor: 1,
          opacity: 1,
          baseScale: 0.86,
          duration: 0.85,
          ease: 'power2.out',
          onUpdate: renderOrbit,
        },
        0,
      )

      tl.to(
        orbitState,
        {
          angle: Math.PI * 5, // 2.5 complete rotations with natural deceleration
          duration: 3.55,
          ease: 'power2.inOut',
          onUpdate: renderOrbit,
        },
        0,
      )

      // PHASE 2: Fade central orbit aura and settle cards one-by-one into final horizontal timeline
      tl.addLabel('settle', '>-0.18')

      if (glowRef.current) {
        tl.to(glowRef.current, { opacity: 0.25, scale: 1.25, duration: 1.1, ease: 'power2.out' }, 'settle')
      }

      events.forEach((_, idx) => {
        const card = cardRefs.current[idx]
        const target = slotTargets[idx]
        if (!card || !target) return

        tl.to(
          card,
          {
            x: target.x,
            y: target.y,
            width: target.w,
            scale: 1,
            opacity: 1,
            rotation: 0,
            rotateX: 0,
            rotateY: 0,
            zIndex: 3,
            duration: 0.92,
            ease: 'power3.out',
          },
          `settle+=${idx * 0.13}`,
        )
      })

      let triggered = false
      const playOnce = () => {
        if (triggered) return
        triggered = true
        tl.play()
      }

      const st = ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 85%',
        once: true,
        onEnter: playOnce,
        onEnterBack: playOnce,
      })

      if (st.progress > 0 || sectionEl.getBoundingClientRect().top < window.innerHeight * 0.9) {
        playOnce()
      }

      ScrollTrigger.refresh()
    }, stageRef)

    return () => ctx.revert()
  }, [events.length])

  return (
    <section id="events" ref={sectionRef} className="timeline-medallion-section section-spacing">
      {/* Ambient floating rose petals & golden particles around timeline */}
      <div className="timeline-ambient-field" aria-hidden="true">
        {AMBIENT_PETALS.map((p) => (
          <span
            key={p.id}
            className={`timeline-petal ${p.isGold ? 'is-gold' : 'is-rose'}`}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Subtle golden floral corner flourishes */}
      <div className="timeline-floral-accent left" aria-hidden="true">❧</div>
      <div className="timeline-floral-accent right" aria-hidden="true">❧</div>

      <div className="container timeline-content-z">
        <SectionHeader
          eyebrow={t.events.eyebrow}
          title={t.events.heading}
          subtitle={t.events.lead}
        />

        <div
          ref={stageRef}
          className={`timeline-orbit-stage ${settled ? 'is-settled' : 'is-animating'}`}
        >
          <div ref={glowRef} className="timeline-orbit-glow" aria-hidden="true" />

          {/* Invisible layout reference grid during animation so target positions match responsive CSS */}
          {!settled && (
            <div className="medallion-row medallion-ghost-row" aria-hidden="true">
              {events.map((ev, idx) => (
                <div
                  key={`ghost-${ev.id}`}
                  ref={(el) => {
                    ghostSlotRefs.current[idx] = el
                  }}
                  className="medallion-arch-btn medallion-ghost-slot"
                >
                  <span className="medallion-num">0{idx + 1}</span>
                  <strong className="medallion-title">{ev.title[language]}</strong>
                  <span className="medallion-date">{ev.date[language]}</span>
                  <span className="medallion-time">{ev.time[language]}</span>
                </div>
              ))}
            </div>
          )}

          {/* Live 5 Ceremony Medallion Arch Cards */}
          <div
            className={settled ? 'medallion-row' : 'medallion-orbit-layer'}
            role="tablist"
            aria-label={t.events.heading}
          >
            {events.map((ev, idx) => {
              const active = ev.id === selectedId
              return (
                <button
                  key={ev.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`medallion-arch-btn ${active ? 'is-active' : ''}`}
                  onClick={() => handleSelectEvent(ev.id)}
                >
                  <span className="medallion-gold-trim" aria-hidden="true" />
                  <span className="medallion-num">0{idx + 1}</span>
                  <strong className="medallion-title">{ev.title[language]}</strong>
                  <span className="medallion-date">{ev.date[language]}</span>
                  <span className="medallion-time">{ev.time[language]}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="medallion-lotus-center">
          <PinkLotusMotif size={58} />
        </div>

        {/* Selected Ceremony Spotlight Scene */}
        <div ref={spotlightRef}>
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
      </div>
    </section>
  )
}
