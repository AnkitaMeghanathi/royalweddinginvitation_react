import React from 'react'
import { motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import { PinkLotusMotif } from './StorybookScenes'
import { LotusDivider, RoyalImage } from './RoyalDecor'

function PortraitCard({ person, roleLabel, language, align = 'left' }) {
  return (
    <motion.article
      className={`royal-portrait-stage align-${align}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="portrait-3d-frame" data-clip-reveal>
        <div className="portrait-arch-shell">
          <div className="portrait-arch-inner">
            <RoyalImage
              src={person.image}
              fallback={person.fallback}
              alt={person.name}
              className="portrait-photo"
            />
          </div>
        </div>
      </div>

      <div className="couple-stage-copy">
        <span className="profile-role">{roleLabel}</span>
        <h3 className="profile-name metallic-gold-heading">{person.name}</h3>
        <p className="profile-parents">{person.parents[language]}</p>
        <p className="profile-origin">{person.origin[language]}</p>
        <p className="profile-intro">{person.intro[language]}</p>
      </div>
    </motion.article>
  )
}

export default function Couple({ language, t }) {
  return (
    <section id="couple" className="mandap-couple-section">
      {/* Scene 4: Grand Draped Floral Mandap revealing "Meet the BRIDE & GROOM" */}
      <div className="mandap-reveal-stage">
        <div className="mandap-backdrop-wrap" data-mandap-curtain>
          <RoyalImage
            src={weddingData.mandapImage}
            alt="Traditional floral wedding mandap"
            className="mandap-backdrop-img"
          />
          <div className="mandap-bottom-cream-fade" aria-hidden="true" />
        </div>

        <motion.div
          className="mandap-arch-title-box"
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <span className="section-eyebrow">{t.couple.eyebrow}</span>
          <h2 className="meet-couple-title">{t.couple.heading}</h2>
          <PinkLotusMotif size={52} />
        </motion.div>
      </div>

      <div className="container couple-portraits-container">
        <div className="couple-editorial-stack">
          <PortraitCard
            person={weddingData.bride}
            roleLabel={t.couple.brideLabel}
            language={language}
            align="left"
          />

          <div className="couple-promise-banner" data-reveal>
            <LotusDivider />
            <h3>{t.couple.connectorTitle}</h3>
            <p>{t.couple.connectorSub}</p>
          </div>

          <PortraitCard
            person={weddingData.groom}
            roleLabel={t.couple.groomLabel}
            language={language}
            align="right"
          />
        </div>
      </div>
    </section>
  )
}
