import React, { useEffect, useState } from 'react'
import { FALLBACK_IMAGE } from '../data/weddingData'

export function RoyalImage({ src, fallback = FALLBACK_IMAGE, alt, className = '', eager = false }) {
  const [imgSrc, setImgSrc] = useState(src)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setImgSrc(src)
  }, [src])

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`${className} ${loaded ? 'is-loaded' : 'is-loading'}`}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imgSrc !== fallback) setImgSrc(fallback)
        else if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE)
      }}
    />
  )
}

export function FloatingPetals({ count = 16 }) {
  return (
    <div className="petal-field" aria-hidden="true">
      {Array.from({ length: count }, (_, idx) => (
        <span
          key={idx}
          className={`petal-particle ${idx % 3 === 0 ? 'gold-petal' : 'rose-petal'}`}
          style={{ '--i': idx }}
        />
      ))}
    </div>
  )
}

export function LotusDivider({ light = false }) {
  return (
    <div className={`lotus-divider ${light ? 'is-light' : ''}`} aria-hidden="true">
      <span className="divider-line" />
      <svg viewBox="0 0 80 34" width="64" height="28" fill="none">
        <path
          d="M40 4C36 12 36 20 40 27C44 20 44 12 40 4Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M40 27C31 24 25 18 24 10C30 13 36 19 40 27Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M40 27C49 24 55 18 56 10C50 13 44 19 40 27Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M40 28C29 28 19 25 14 19C21 20 31 23 40 28Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M40 28C51 28 61 25 66 19C59 20 49 23 40 28Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="40" cy="30" r="1.6" fill="currentColor" />
      </svg>
      <span className="divider-line" />
    </div>
  )
}

export function SectionHeader({ eyebrow, title, subtitle, hindi, light = false }) {
  return (
    <header className={`section-header ${light ? 'is-light' : ''}`} data-reveal>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {hindi && <p className="section-hindi">{hindi}</p>}
      {subtitle && <p className="section-lead">{subtitle}</p>}
      <LotusDivider light={light} />
    </header>
  )
}
