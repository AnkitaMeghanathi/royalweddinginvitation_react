import React from 'react'
import { motion } from 'framer-motion'
import { weddingData } from '../data/weddingData'
import { GaneshCrest } from './StorybookScenes'
import { LotusDivider, RoyalImage } from './RoyalDecor'

export default function Introduction({ language, t }) {
  return (
    <section id="introduction" className="aisle-and-arch-section">
      {/* Scene 2A: Couple walking down floral carpet aisle toward Shri Ram Mandir */}
      <div className="aisle-panorama" data-aisle-zoom>
        <RoyalImage
          src={weddingData.aisleCoupleImage}
          alt="Bride and Groom walking down the floral aisle toward Shri Ram Mandir"
          className="aisle-panorama-img"
          eager
        />
        <div className="aisle-top-fade" aria-hidden="true" />
      </div>

      {/* Scene 2B: Rising Scalloped Cream & Gold Ganesh Blessing Arch */}
      <div className="container narrow-container arch-rise-wrap">
        <motion.div
          className="scalloped-arch-card"
          initial={{ opacity: 0, y: 64 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="scalloped-crown" aria-hidden="true">
            <svg viewBox="0 0 600 64" preserveAspectRatio="none" fill="none">
              <path
                d="M0 64 Q45 12 95 42 Q145 4 200 36 Q250 2 300 22 Q350 2 400 36 Q455 4 505 42 Q555 12 600 64 Z"
                fill="#faf4e8"
                stroke="#c6a15b"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="scalloped-arch-inner">
            <GaneshCrest />
            <p className="arch-mantra">|| श्री गणेशाय नमः ||</p>
            <p className="arch-parents-line">{weddingData.bride.parents[language]}</p>
            <p className="arch-parents-line">{weddingData.groom.parents[language]}</p>

            <LotusDivider />

            <h2 className="arch-heading">{t.intro.heading}</h2>
            <p className="arch-invite-line">{t.intro.inviteLine}</p>

            <div className="arch-couple-lockup">
              <span>{weddingData.bride.name}</span>
              <em>&amp;</em>
              <span>{weddingData.groom.name}</span>
            </div>

            <p className="arch-story-copy">{t.intro.paragraph1}</p>
            <p className="arch-hindi-line">{t.intro.subline}</p>
          </div>
        </motion.div>
      </div>

      {/* Scene 3: Uploaded Peacock Garden Bridge & Palace Domes Panorama */}
      <div className="peacock-bridge-band" data-reveal>
        <RoyalImage
          src={weddingData.peacockBridgeImage}
          fallback={weddingData.heroImage}
          alt="Twin royal peacocks flanking a marigold-draped sandstone bridge over a palace lotus pond"
          className="peacock-bridge-photo"
        />
      </div>
    </section>
  )
}
