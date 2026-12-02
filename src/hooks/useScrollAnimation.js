import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            paused: true,
          },
        )

        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () => tween.play(),
          onEnterBack: () => tween.play(),
        })

        if (st.progress > 0 || el.getBoundingClientRect().top < window.innerHeight * 0.92) {
          tween.progress(1)
        }
      })

      gsap.utils.toArray('[data-clip-reveal]').forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.45 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            paused: true,
          },
        )

        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => tween.play(),
          onEnterBack: () => tween.play(),
        })

        if (st.progress > 0 || el.getBoundingClientRect().top < window.innerHeight * 0.92) {
          tween.progress(1)
        }
      })

      // Ram Mandir gentle cinematic push-in on initial scroll
      gsap.utils.toArray('[data-mandir-zoom]').forEach((el) => {
        gsap.to(el, {
          scale: 1.14,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

      // Floral Aisle Couple parallax zoom
      gsap.utils.toArray('[data-aisle-zoom]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.0 },
          {
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      // Draped Mandap scroll reveal parallax
      gsap.utils.toArray('[data-mandap-curtain]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    })

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad, { passive: true })

    return () => {
      window.removeEventListener('load', onLoad)
      ctx.revert()
    }
  }, [])
}
