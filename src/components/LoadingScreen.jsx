import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LotusDivider } from './RoyalDecor'
import { weddingData } from '../data/weddingData'

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="royal-loader"
          role="status"
          aria-label="Loading The Royal Wedding Chronicles"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="loader-crest">
            <span className="loader-mantra">|| श्री राम जय राम जय जय राम ||</span>
            <h2 className="loader-brand">The Royal Wedding Chronicles</h2>
            <p className="loader-names">
              {weddingData.bride.firstName} <em>&amp;</em> {weddingData.groom.firstName}
            </p>
            <LotusDivider light />
            <div className="loader-bar-track">
              <motion.div
                className="loader-bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
