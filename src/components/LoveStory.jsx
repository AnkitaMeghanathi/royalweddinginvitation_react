import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import { RoyalImage, SectionHeader } from './RoyalDecor'

function Tilt3DFrame({ children }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 10, ry: px * 12 })
  }

  return (
    <div
      className="tilt-3d-wrapper"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      {children}
    </div>
  )
}

export default function LoveStory({ language, t }) {
  return (
    <section id="story" className="story-section section-spacing">
      <div className="container">
        <SectionHeader
          eyebrow={t.story.eyebrow}
          title={t.story.heading}
          subtitle={t.story.lead}
        />

        <div className="story-timeline">
          <div className="story-spine" aria-hidden="true" />
          {weddingData.loveStory.map((chapter, idx) => {
            const isReversed = idx % 2 === 1
            return (
              <motion.article
                key={chapter.id}
                className={`story-chapter ${isReversed ? 'is-reversed' : ''}`}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="story-media-col">
                  <Tilt3DFrame>
                    <div className="story-photo-frame story-3d-card" data-clip-reveal>
                      <RoyalImage
                        src={chapter.image}
                        alt={chapter.title[language]}
                        className="story-photo"
                      />
                    </div>
                  </Tilt3DFrame>
                </div>

                <div className="story-node" aria-hidden="true">
                  <span>{chapter.year}</span>
                </div>

                <div className="story-text-col">
                  <span className="story-step">
                    0{idx + 1} · {chapter.subtitle[language]}
                  </span>
                  <h3>{chapter.title[language]}</h3>
                  <p>{chapter.text[language]}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
