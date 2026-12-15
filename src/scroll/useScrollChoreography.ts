import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Pose } from './keyframes'
import type { Halo } from '../theme'

gsap.registerPlugin(ScrollTrigger)

export type Stage = { pose: Pose; halo: Halo }

type Options = {
  container: RefObject<HTMLElement | null>
  /** Capa de fondo cuyas variables CSS (--hx, --halo-a, --halo-b) mueven y tiñen el halo. */
  background: RefObject<HTMLElement | null>
  poseRef: RefObject<Pose>
  /** Una etapa por sección, en orden (la primera es la inicial). */
  stages: Stage[]
  reducedMotion: boolean
}

const haloVars = ({ pose, halo }: Stage) => ({ '--hx': pose.x, '--halo-a': halo[0], '--halo-b': halo[1] })

/**
 * Cada sección mide 100vh: el timeline reparte un tramo por sección,
 * así la zapatilla (y su halo) llegan a su pose justo cuando la sección ocupa la pantalla.
 */
export function useScrollChoreography({ container, background, poseRef, stages, reducedMotion }: Options) {
  useLayoutEffect(() => {
    const root = container.current
    const bg = background.current
    if (!root || !bg) return

    const ctx = gsap.context(() => {
      Object.assign(poseRef.current, stages[0].pose)
      gsap.set(bg, haloVars(stages[0]))

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reducedMotion ? true : 0.8,
        },
      })
      stages.slice(1).forEach((stage) => {
        tl.to(poseRef.current, { ...stage.pose })
        tl.to(bg, haloVars(stage), '<')
      })

      if (reducedMotion) return

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el.children, {
          autoAlpha: 0,
          y: 60,
          rotate: () => gsap.utils.random(-4, 4),
          duration: 0.9,
          stagger: 0.08,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: el, start: 'top 75%', toggleActions: 'play none none reverse' },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [container, background, poseRef, stages, reducedMotion])
}
