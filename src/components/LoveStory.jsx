import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MailOpen, RotateCw, Sparkles, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { weddingData } from '../data/weddingData'
import { FloatingPetals, LotusDivider, RoyalImage } from './RoyalDecor'

gsap.registerPlugin(ScrollTrigger)

function PolaroidFlipCard({ item, language, index }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <button
      type="button"
      className={`story-polaroid-card tilt-${index % 4} ${flipped ? 'is-flipped' : ''}`}
      onClick={() => setFlipped((prev) => !prev)}
      aria-pressed={flipped}
      aria-label={`${item.frontTitle[language]} — ${item.backNote[language]}`}
    >
      <div className="story-polaroid-inner">
        <div className="story-polaroid-face story-polaroid-front">
          <div className="story-polaroid-img-wrap">
            <RoyalImage
              src={item.image}
              alt={item.frontTitle[language]}
              className="story-polaroid-img"
            />
          </div>
          <div className="story-polaroid-meta">
            <span className="story-polaroid-title">{item.frontTitle[language]}</span>
            <span className="story-polaroid-flip-hint">
              <RotateCw size={11} /> {item.date}
            </span>
          </div>
        </div>

        <div className="story-polaroid-face story-polaroid-back">
          <span className="polaroid-back-date">{item.date}</span>
          <LotusDivider />
          <p className="polaroid-back-note">{item.backNote[language]}</p>
          <span className="polaroid-back-names">
            {weddingData.bride.firstName} &amp; {weddingData.groom.firstName}
          </span>
        </div>
      </div>
    </button>
  )
}

function GoldenEnvelope3D({ language }) {
  const [phase, setPhase] = useState('closed') // 'closed' | 'breaking' | 'open'
  const breakTimerRef = useRef(null)
  const letter = weddingData.loveLetter
  const isOpen = phase === 'open'
  const isBreaking = phase === 'breaking' || phase === 'open'

  useEffect(() => {
    return () => {
      if (breakTimerRef.current) window.clearTimeout(breakTimerRef.current)
    }
  }, [])

  const handleOpen = () => {
    if (phase !== 'closed') return
    setPhase('breaking')
    breakTimerRef.current = window.setTimeout(() => {
      setPhase('open')
    }, 340)
  }

  const handleClose = () => {
    if (breakTimerRef.current) window.clearTimeout(breakTimerRef.current)
    setPhase('closed')
  }

  const toggleEnvelope = () => {
    if (phase === 'closed') handleOpen()
    else handleClose()
  }

  return (
    <div className="envelope-stage">
      <div className={`golden-envelope-3d ${isBreaking ? 'is-breaking' : ''} ${isOpen ? 'is-open' : ''}`}>
        <div className="envelope-interactive-body">
          <div className="envelope-back-pocket" />

          {/* Rising Handwritten Cream Wedding Invitation Card */}
          <article
            className="handwritten-letter-sheet"
            aria-hidden={!isOpen}
          >
            <div className="letter-border-inner">
              <span className="letter-crest">✦ ❧ ✦</span>
              <p className="letter-salutation">{letter.salutation[language]}</p>
              <p className="letter-couple-names">
                {weddingData.bride.name} <em>&amp;</em> {weddingData.groom.name}
              </p>
              <p className="letter-event-meta">
                {weddingData.date[language]} · {weddingData.venue.name[language]}
              </p>
              <p className="letter-body">{letter.body[language]}</p>
              <p className="letter-signoff">{letter.signOff[language]}</p>
              <p className="letter-signature">
                {weddingData.bride.firstName} &amp; {weddingData.groom.firstName}
              </p>
            </div>
          </article>

          <div className="envelope-front-folds" />
          <div className="envelope-top-flap" />

          {/* Clickable Red Circular Wax Seal with Break Animation */}
          <button
            type="button"
            className="envelope-center-wax-seal"
            onClick={handleOpen}
            aria-expanded={isOpen}
            aria-label={letter.prompt[language]}
          >
            <span className="wax-seal-half wax-left" aria-hidden="true" />
            <span className="wax-seal-half wax-right" aria-hidden="true" />
            <span className="wax-seal-emblem" aria-hidden="true">
              <MailOpen size={19} />
            </span>
          </button>
        </div>

        <button
          type="button"
          className="envelope-wax-seal-btn"
          onClick={toggleEnvelope}
          aria-expanded={isOpen}
        >
          <span className="wax-seal-circle">
            <MailOpen size={16} />
          </span>
          <span className="wax-seal-label">
            {isOpen ? letter.closePrompt[language] : letter.prompt[language]}
          </span>
        </button>
      </div>
    </div>
  )
}

export default function LoveStory({ language, t }) {
  const sectionRef = useRef(null)
  const [storyPhoto, setStoryPhoto] = useState(null)

  useEffect(() => {
    if (!storyPhoto) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setStoryPhoto(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [storyPhoto])

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const ctx = gsap.context(() => {
      // 1. Opening Palace slow camera push-in on scroll
      gsap.fromTo(
        '[data-story-palace-bg]',
        { scale: 1, yPercent: 0 },
        {
          scale: 1.14,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-opening-palace',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      // 2. Five Chapters: Opposite photographs glide in from left & right and join in the center
      gsap.utils.toArray('[data-converge-pair]').forEach((pair) => {
        const leftCard = pair.querySelector('[data-photo-left]')
        const rightCard = pair.querySelector('[data-photo-right]')
        const centerCrest = pair.querySelector('[data-center-crest]')
        const chapterBackdrop = pair.closest('.story-chapter-cinema')?.querySelector('[data-chapter-bg]')

        if (chapterBackdrop) {
          gsap.fromTo(
            chapterBackdrop,
            { scale: 1.08, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: pair.closest('.story-chapter-cinema'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }

        if (leftCard && rightCard) {
          const isMobile = window.innerWidth <= 640
          const startOffset = isMobile ? 52 : 128
          const joinOffset = isMobile ? -10 : -20

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pair,
              start: 'top 84%',
              end: 'center 52%',
              scrub: 0.9,
            },
          })

          tl.fromTo(
            leftCard,
            { x: -startOffset, rotation: -14, opacity: 0.15, scale: 0.9 },
            { x: joinOffset, rotation: -4, opacity: 1, scale: 1, ease: 'power2.out' },
            0,
          ).fromTo(
            rightCard,
            { x: startOffset, rotation: 14, opacity: 0.15, scale: 0.9 },
            { x: -joinOffset, rotation: 4, opacity: 1, scale: 1, ease: 'power2.out' },
            0,
          )

          if (centerCrest) {
            tl.fromTo(
              centerCrest,
              { scale: 0.4, opacity: 0 },
              { scale: 1, opacity: 1, ease: 'back.out(1.6)' },
              0.45,
            )
          }
        }
      })

      // 3. Final Union: Two golden rings glide together & interlock in the center
      const ringsStage = sectionEl.querySelector('[data-rings-union]')
      if (ringsStage) {
        const ringL = ringsStage.querySelector('[data-ring-left]')
        const ringR = ringsStage.querySelector('[data-ring-right]')
        const ringAura = ringsStage.querySelector('[data-rings-aura]')

        const ringsTl = gsap.timeline({
          scrollTrigger: {
            trigger: ringsStage,
            start: 'top 82%',
            end: 'center 56%',
            scrub: 0.85,
          },
        })

        if (ringL && ringR) {
          ringsTl
            .fromTo(
              ringL,
              { x: -115, rotation: -32, opacity: 0.2 },
              { x: -16, rotation: 0, opacity: 1, ease: 'power2.out' },
              0,
            )
            .fromTo(
              ringR,
              { x: 115, rotation: 32, opacity: 0.2 },
              { x: 16, rotation: 0, opacity: 1, ease: 'power2.out' },
              0,
            )
        }
        if (ringAura) {
          ringsTl.fromTo(ringAura, { scale: 0.5, opacity: 0 }, { scale: 1.15, opacity: 1 }, 0.35)
        }
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="story" ref={sectionRef} className="cinematic-love-story">
      {/* 1. Opening Scene: Majestic Royal Palace, Warm Golden Light & Floating Rose Petals */}
      <div className="story-opening-palace">
        <div className="story-opening-bg-wrap" data-story-palace-bg>
          <RoyalImage
            src={weddingData.loveStoryBackdrop}
            alt="Royal Indian Palace Courtyard at golden hour"
            className="story-opening-bg-img"
          />
        </div>
        <div className="story-opening-golden-veil" aria-hidden="true" />
        <FloatingPetals count={18} />

        <div className="container story-opening-copy" data-reveal>
          <span className="section-eyebrow light-eyebrow">{t.story.eyebrow}</span>
          <h2 className="story-opening-heading">{t.story.heading}</h2>
          <p className="story-opening-lead">{t.story.lead}</p>
          <LotusDivider light />
        </div>
      </div>

      {/* 2. Five Scroll-Driven Romantic Chapters */}
      <div className="story-chapters-reel">
        {weddingData.loveStory.map((chapter, idx) => (
          <article key={chapter.id} className="story-chapter-cinema">
            <div className="story-chapter-backdrop-wrap" data-chapter-bg>
              <RoyalImage
                src={chapter.backdrop}
                fallback={weddingData.loveStoryBackdrop}
                alt={chapter.title[language]}
                className="story-chapter-backdrop-img"
              />
              <div className="story-chapter-scrim" aria-hidden="true" />
            </div>

            <div className="container story-chapter-inner">
              <div className="story-chapter-header" data-reveal>
                <span className="chapter-tag">{chapter.year} · {chapter.subtitle[language]}</span>
                <h3>{chapter.title[language]}</h3>
              </div>

              {/* Opposite Photographs Converging in the Center */}
              <div className="converge-photo-stage" data-converge-pair>
                <button
                  type="button"
                  className="converge-card left-card"
                  data-photo-left
                  onClick={() =>
                    setStoryPhoto({
                      src: chapter.leftImage,
                      title: chapter.title[language],
                      caption: chapter.text[language],
                    })
                  }
                  aria-label={chapter.title[language]}
                >
                  <RoyalImage
                    src={chapter.leftImage}
                    fallback={weddingData.loveStoryBackdrop}
                    alt={`${chapter.title[language]} memory 1`}
                    className="converge-img"
                  />
                </button>

                <div className="converge-center-crest" data-center-crest aria-hidden="true">
                  <span>0{idx + 1}</span>
                </div>

                <button
                  type="button"
                  className="converge-card right-card"
                  data-photo-right
                  onClick={() =>
                    setStoryPhoto({
                      src: chapter.rightImage,
                      title: chapter.title[language],
                      caption: chapter.text[language],
                    })
                  }
                  aria-label={chapter.title[language]}
                >
                  <RoyalImage
                    src={chapter.rightImage}
                    fallback={weddingData.loveStoryBackdrop}
                    alt={`${chapter.title[language]} memory 2`}
                    className="converge-img"
                  />
                </button>
              </div>

              <p className="story-chapter-narrative" data-reveal>
                {chapter.text[language]}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* 3. Interactive 3D Golden Envelope & Floating 3D Flip Polaroids */}
      <div className="story-letter-and-polaroids section-spacing">
        <div className="container">
          <GoldenEnvelope3D language={language} />

          <div className="story-polaroids-block">
            <div className="story-polaroids-head" data-reveal>
              <span className="section-eyebrow">{t.story.polaroidHeading}</span>
              <p className="polaroids-hint-line">{t.story.polaroidHint}</p>
            </div>

            <div className="story-polaroids-grid">
              {weddingData.storyPolaroids.map((pol, idx) => (
                <PolaroidFlipCard key={pol.id} item={pol} language={language} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Final Union Scene: Two Golden Rings Interlocking + Couple Names + Closing Quote */}
      <div className="story-rings-finale section-spacing" data-rings-union>
        <div className="rings-ambient-aura" data-rings-aura aria-hidden="true" />
        <FloatingPetals count={14} />

        <div className="container narrow-container rings-finale-content">
          <div className="interlocking-rings-stage" aria-hidden="true">
            <svg className="golden-ring-svg left-ring" data-ring-left viewBox="0 0 120 120" fill="none">
              <defs>
                <linearGradient id="ringGoldL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fff4ce" />
                  <stop offset="45%" stopColor="#d9b25f" />
                  <stop offset="100%" stopColor="#8d6220" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="42" stroke="url(#ringGoldL)" strokeWidth="11" />
              <circle cx="60" cy="60" r="37" stroke="#fff7df" strokeWidth="1" opacity="0.65" />
            </svg>

            <svg className="golden-ring-svg right-ring" data-ring-right viewBox="0 0 120 120" fill="none">
              <defs>
                <linearGradient id="ringGoldR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fff4ce" />
                  <stop offset="45%" stopColor="#d9b25f" />
                  <stop offset="100%" stopColor="#8d6220" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="42" stroke="url(#ringGoldR)" strokeWidth="11" />
              <polygon points="60,8 68,20 60,28 52,20" fill="#fff7e2" stroke="#d4af5c" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="rings-names-reveal" data-reveal>
            <Sparkles className="rings-sparkle-icon" size={18} />
            <h3 className="rings-couple-names">
              <span>{weddingData.bride.name}</span>
              <em>&amp;</em>
              <span>{weddingData.groom.name}</span>
            </h3>
            <LotusDivider light />
            <p className="rings-closing-quote">{t.story.finaleLine}</p>
          </div>
        </div>
      </div>

      {typeof document !== 'undefined' &&
        storyPhoto &&
        createPortal(
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={storyPhoto.title}
            onClick={() => setStoryPhoto(null)}
          >
            <button
              type="button"
              className="lightbox-btn lightbox-close"
              onClick={() => setStoryPhoto(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
              <RoyalImage
                src={storyPhoto.src}
                fallback={weddingData.loveStoryBackdrop}
                alt={storyPhoto.title}
                className="lightbox-img"
                eager
              />
              <figcaption>
                <span>{storyPhoto.title}</span>
                <strong>{storyPhoto.caption}</strong>
              </figcaption>
            </figure>
          </div>,
          document.body,
        )}
    </section>
  )
}
