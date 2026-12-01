import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from './hooks/useLanguage'
import { useScrollAnimation } from './hooks/useScrollAnimation'
import { weddingData } from './data/weddingData'
import Particles3DOverlay from './components/three/Particles3DOverlay'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import Events from './components/Events'
import Couple from './components/Couple'
import LoveStory from './components/LoveStory'
import Gallery from './components/Gallery'
import Venue from './components/Venue'
import RSVP from './components/RSVP'
import Countdown from './components/Countdown'
import Footer from './components/Footer'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const { language, setLanguage, t } = useLanguage()
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sceneReady, setSceneReady] = useState(false)
  const audioRef = useRef(null)
  const progressBarRef = useRef(null)

  useScrollAnimation()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false)
      setSceneReady(true)
    }, 1150)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${self.progress})`
        }
      },
    })
    return () => st.kill()
  }, [])

  const startMusicIfPaused = async () => {
    const audio = audioRef.current
    if (!audio || musicPlaying) return
    try {
      audio.volume = 0.32
      await audio.play()
      setMusicPlaying(true)
    } catch {
      // Audio starts cleanly only after user interaction
    }
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (musicPlaying) {
      audio.pause()
      setMusicPlaying(false)
      return
    }
    try {
      audio.volume = 0.32
      await audio.play()
      setMusicPlaying(true)
    } catch {
      setMusicPlaying(false)
    }
  }

  return (
    <div className={`wedding-site storybook-theme lang-${language}`}>
      <LoadingScreen visible={loading} />
      <CustomCursor />

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-fill" />
      </div>

      {/* Real-time Three.js floating rose petals & golden sparkles */}
      <Particles3DOverlay />

      <audio ref={audioRef} src={weddingData.musicSrc} loop preload="none" />

      <Navbar
        language={language}
        setLanguage={setLanguage}
        t={t}
        musicPlaying={musicPlaying}
        onToggleMusic={toggleMusic}
      />

      <main className="foreground-story-layer">
        <Hero
          language={language}
          t={t}
          sceneReady={sceneReady}
          onDiscover={startMusicIfPaused}
        />
        <Introduction language={language} t={t} />
        <Events language={language} t={t} />
        <Couple language={language} t={t} />
        <LoveStory language={language} t={t} />
        <Gallery language={language} t={t} />
        <Venue language={language} t={t} />
        <RSVP language={language} t={t} />
        <Countdown language={language} t={t} />
      </main>

      <Footer language={language} t={t} />
    </div>
  )
}
