import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { RoyalImage } from './RoyalDecor'

gsap.registerPlugin(ScrollTrigger)

// Final horizontal Polaroid exhibition layout matching the reference composition:
// 1st & 5th tilted outward, 2nd & 4th slightly tilted, middle card upright.
const FINAL_SLOTS = [
  { angle: -15, y: 34, z: 1 },
  { angle: -7, y: 10, z: 2 },
  { angle: 0, y: 0, z: 4 },
  { angle: 7, y: 10, z: 2 },
  { angle: 15, y: 34, z: 1 },
]

function getResponsiveMetrics(stageWidth) {
  if (stageWidth <= 480) {
    return { slotStep: Math.min(62, stageWidth * 0.165), rx: Math.min(115, stageWidth * 0.3), ry: 52, yScale: 0.55 }
  }
  if (stageWidth <= 768) {
    return { slotStep: Math.min(104, stageWidth * 0.16), rx: Math.min(175, stageWidth * 0.28), ry: 72, yScale: 0.72 }
  }
  return { slotStep: Math.min(168, stageWidth * 0.165), rx: Math.min(260, stageWidth * 0.26), ry: 95, yScale: 1 }
}

export default function Gallery({ language, t }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const [settled, setSettled] = useState(false)
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const settledRef = useRef(false)

  // Strictly use the existing 5 wedding gallery images — no additions or replacements.
  const exhibitionCards = weddingData.gallery.slice(0, 5)

  const stepLightbox = (delta) => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + delta + exhibitionCards.length) % exhibitionCards.length,
    )
  }

  useEffect(() => {
    if (activeIndex === null) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % exhibitionCards.length))
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + exhibitionCards.length) % exhibitionCards.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, exhibitionCards.length])

  useLayoutEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const placeCardsFinal = (immediate = false) => {
      const width = stageEl.clientWidth || window.innerWidth
      const { slotStep, yScale } = getResponsiveMetrics(width)

      exhibitionCards.forEach((_, idx) => {
        const card = cardRefs.current[idx]
        if (!card) return
        const slot = FINAL_SLOTS[idx]
        const target = {
          x: (idx - 2) * slotStep,
          y: slot.y * yScale,
          rotation: slot.angle,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          zIndex: slot.z,
        }
        if (immediate) gsap.set(card, target)
        else gsap.to(card, { ...target, duration: 0.45, ease: 'power2.out' })
      })
    }

    if (prefersReduced) {
      exhibitionCards.forEach((_, idx) => {
        const card = cardRefs.current[idx]
        if (card) gsap.set(card, { xPercent: -50, yPercent: -50 })
      })
      placeCardsFinal(true)
      settledRef.current = true
      setSettled(true)
      return undefined
    }

    const ctx = gsap.context(() => {
      // Stage 0: Hide all 5 cards centered in space before entering the viewport
      exhibitionCards.forEach((_, idx) => {
        const card = cardRefs.current[idx]
        if (!card) return
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: 0.32,
          rotation: (idx - 2) * 14,
          rotateX: 16,
          rotateY: (idx - 2) * 20,
          opacity: 0,
          zIndex: idx + 1,
        })
      })

      const orbitState = {
        angle: 0,
        radiusProgress: 0,
        cardOpacity: 0,
        baseScale: 0.42,
      }

      const renderOrbitFrame = () => {
        const width = stageEl.clientWidth || window.innerWidth
        const { rx, ry } = getResponsiveMetrics(width)
        const curRx = rx * orbitState.radiusProgress
        const curRy = ry * orbitState.radiusProgress

        exhibitionCards.forEach((_, idx) => {
          const card = cardRefs.current[idx]
          if (!card) return
          const theta = orbitState.angle + (idx * Math.PI * 2) / exhibitionCards.length
          const depth = Math.sin(theta) // -1 (far) .. +1 (near)
          const ox = Math.cos(theta) * curRx
          const oy = Math.sin(theta) * curRy
          const depthScale = orbitState.baseScale * (0.8 + (depth + 1) * 0.16)

          gsap.set(card, {
            x: ox,
            y: oy,
            scale: depthScale,
            opacity: orbitState.cardOpacity,
            rotateY: Math.cos(theta) * 24,
            rotateX: -depth * 10,
            rotation: Math.sin(theta + idx * 0.7) * 8,
            zIndex: Math.round((depth + 1) * 10) + 2,
          })
        })
      }

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          settledRef.current = true
          setSettled(true)
        },
      })

      // STAGE 1: Cards float outward into circular 3D orbit & complete ~2.5 rotations (900°)
      tl.to(orbitState, {
        radiusProgress: 1,
        cardOpacity: 1,
        baseScale: 0.88,
        duration: 0.85,
        ease: 'power2.out',
        onUpdate: renderOrbitFrame,
      })

      tl.to(
        orbitState,
        {
          angle: Math.PI * 5, // 2.5 full 360° rotations with smooth ease-out deceleration
          duration: 3.6,
          ease: 'power2.inOut',
          onUpdate: renderOrbitFrame,
        },
        0,
      )

      // STAGE 2: Smoothly settle all 5 cards one-by-one into final horizontal exhibition positions
      tl.addLabel('settle', '>-0.18')

      const widthAtBuild = stageEl.clientWidth || window.innerWidth
      const { slotStep, yScale } = getResponsiveMetrics(widthAtBuild)

      exhibitionCards.forEach((_, idx) => {
        const card = cardRefs.current[idx]
        if (!card) return
        const slot = FINAL_SLOTS[idx]
        tl.to(
          card,
          {
            x: (idx - 2) * slotStep,
            y: slot.y * yScale,
            rotation: slot.angle,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            zIndex: slot.z,
            duration: 1.05,
            ease: 'power3.out',
          },
          `settle+=${idx * 0.11}`,
        )
      })

      let triggered = false
      const playOnce = () => {
        if (triggered) return
        triggered = true
        tl.play()
      }

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 85%',
        once: true,
        onEnter: playOnce,
        onEnterBack: playOnce,
      })

      if (
        st.progress > 0 ||
        (sectionRef.current && sectionRef.current.getBoundingClientRect().top < window.innerHeight * 0.9)
      ) {
        playOnce()
      }

      ScrollTrigger.refresh()
    }, stageRef)

    const onResize = () => {
      if (settledRef.current) placeCardsFinal(true)
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [exhibitionCards.length])

  return (
    <section id="gallery" ref={sectionRef} className="fanned-gallery-section">
      <div className="container arc-stage-container">
        <div
          ref={stageRef}
          className={`orbit-gallery-stage ${settled ? 'is-settled' : ''}`}
          aria-label="3D Exhibition Gallery"
        >
          {exhibitionCards.map((item, idx) => (
            <button
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el
              }}
              type="button"
              className="polaroid-exhibition-card"
              onClick={() => setActiveIndex(idx)}
              aria-label={item.caption[language]}
            >
              <span className="polaroid-gold-corner tl" aria-hidden="true" />
              <span className="polaroid-gold-corner br" aria-hidden="true" />
              <div className="polaroid-photo-box">
                <RoyalImage
                  src={item.src}
                  fallback={item.fallback}
                  alt={item.caption[language]}
                  className="polaroid-photo-img"
                  eager
                />
              </div>
              <div className="polaroid-bottom-strip">
                <span className="polaroid-gold-flourish" aria-hidden="true">✦</span>
                <span className="polaroid-expand-icon" aria-hidden="true">
                  <Expand size={11} />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="arc-caption-block" data-reveal>
          <p className="exhibition-caption-label">3D EXHIBITION GALLERY</p>
          <h2 className="arc-headline">
            {language === 'hi' ? 'उत्सव की घड़ी निकट है' : 'Almost time to celebrate'}
          </h2>
          <p className="arc-subtext">{t.gallery.lead}</p>
        </div>
      </div>

      {/* Full-bleed Celebration Highlight Banner */}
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

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeIndex !== null && (
              <motion.div
                className="gallery-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={exhibitionCards[activeIndex].caption[language]}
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
                  key={exhibitionCards[activeIndex].id}
                  className="lightbox-figure"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <RoyalImage
                    src={exhibitionCards[activeIndex].src}
                    fallback={exhibitionCards[activeIndex].fallback}
                    alt={exhibitionCards[activeIndex].caption[language]}
                    className="lightbox-img"
                    eager
                  />
                  <figcaption>
                    <span>{exhibitionCards[activeIndex].category[language]}</span>
                    <strong>{exhibitionCards[activeIndex].caption[language]}</strong>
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
          </AnimatePresence>,
          document.body,
        )}
    </section>
  )
}
