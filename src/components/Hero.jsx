import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Sparkles } from 'lucide-react'
import { weddingData } from '../data/weddingData'
import { HangingBellsAndGarlands } from './StorybookScenes'
import { RoyalImage } from './RoyalDecor'
import { scrollToSection } from './Navbar'

export default function Hero({ language, t, sceneReady, onDiscover }) {
  const handleDiscover = () => {
    if (onDiscover) onDiscover()
    scrollToSection('introduction')
  }

  return (
    <section id="home" className="storybook-hero">
      <HangingBellsAndGarlands />

      <div className="hero-sky-copy">
        <motion.p
          className="hero-ram-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={sceneReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.85, delay: 0.45 }}
        >
          {t.hero.templeEyebrow}
        </motion.p>

        <div className="hero-weds-lockup">
          <motion.h1
            className="hero-bride-title"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={sceneReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            {weddingData.bride.firstName}
          </motion.h1>

          <motion.span
            className="hero-weds-word"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={sceneReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.75, delay: 1.25 }}
          >
            {language === 'hi' ? 'संग' : 'weds'}
          </motion.span>

          <motion.p
            className="hero-groom-title"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={sceneReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.94 }}
            transition={{ duration: 1.0, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {weddingData.groom.firstName}
          </motion.p>
        </div>

        <motion.div
          className="hero-date-line"
          initial={{ opacity: 0, y: 10 }}
          animate={sceneReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.8, delay: 1.95 }}
        >
          <span>{weddingData.date[language]}</span>
          <span className="dot">◆</span>
          <span>{weddingData.locationShort[language]}</span>
        </motion.div>

        <motion.p
          className="hero-ram-blessing"
          initial={{ opacity: 0 }}
          animate={sceneReady ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, delay: 2.25 }}
        >
          {t.hero.ramBlessing}
        </motion.p>

        <motion.div
          className="hero-action-row"
          initial={{ opacity: 0, y: 12 }}
          animate={sceneReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.8, delay: 2.55 }}
        >
          <button type="button" className="royal-btn" onClick={handleDiscover}>
            <Sparkles size={15} />
            <span>{t.hero.cta}</span>
          </button>
        </motion.div>
      </div>

      {/* Center-bottom Shri Ram Mandir illustration that scales gently as visitor scrolls */}
      <div className="hero-mandir-canvas" data-mandir-zoom>
        <RoyalImage
          src={weddingData.heroImage}
          alt="Shri Ram Mandir Ayodhya at sunrise"
          className="hero-mandir-img"
          eager
        />
      </div>

      <a
        href="#introduction"
        onClick={(e) => {
          e.preventDefault()
          scrollToSection('introduction')
        }}
        className="storybook-scroll-cue"
      >
        <span>{t.hero.scrollHint}</span>
        <ChevronDown size={16} />
      </a>
    </section>
  )
}
