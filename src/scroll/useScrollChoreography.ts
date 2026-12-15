import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Pose } from './keyframes'

gsap.registerPlugin(ScrollTrigger)

type Options = {
  container: RefObject<HTMLElement | null>
  poseRef: RefObject<Pose>
  /** Pose de cada sección, en orden (la primera es la inicial). */
  poses: Pose[]
  reducedMotion: boolean
}

/**
 * Cada sección mide 100vh: el timeline reparte un tramo por sección,
 * así la zapatilla llega a su pose justo cuando la sección ocupa la pantalla.
 */
export function useScrollChoreography({ container, poseRef, poses, reducedMotion }: Options) {
  useLayoutEffect(() => {
    const root = container.current
    if (!root) return

    const ctx = gsap.context(() => {
      Object.assign(poseRef.current, poses[0])

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reducedMotion ? true : 0.8,
        },
      })
      poses.slice(1).forEach((pose) => tl.to(poseRef.current, { ...pose }))

      if (reducedMotion) return

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el.children, {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [container, poseRef, poses, reducedMotion])
}
