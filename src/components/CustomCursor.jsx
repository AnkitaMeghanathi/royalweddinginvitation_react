import React, { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return undefined

    setEnabled(true)
    let mx = -100
    let my = -100
    let rx = -100
    let ry = -100
    let rafId = 0

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`
      }
    }

    const animateRing = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      }
      rafId = window.requestAnimationFrame(animateRing)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafId = window.requestAnimationFrame(animateRing)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div ref={ringRef} className="royal-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="royal-cursor-dot" aria-hidden="true" />
    </>
  )
}
