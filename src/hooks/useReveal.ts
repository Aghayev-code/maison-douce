import type { RefObject } from 'react'
import { gsap, MOTION_OK, SplitText, useGSAP } from '../lib/gsap'

/**
 * Scroll choreography for one section, driven by data attributes:
 *   data-lines         heading lines rise out of a mask
 *   data-unveil        a picture frame opens while its image settles
 *   data-drift="40"    element travels that many pixels across the viewport
 * Everything is reverted on unmount, and nothing runs under reduced motion.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-lines]', scope.current).forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            // Room for descenders inside the mask.
            linesClass: 'pb-[0.14em] -mb-[0.14em]',
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 1.1,
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-unveil]', scope.current).forEach((el) => {
          const trigger = { trigger: el, start: 'top 88%', once: true }
          gsap.fromTo(
            el,
            { clipPath: 'inset(16% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, clearProps: 'clipPath', scrollTrigger: trigger },
          )
          const img = el.querySelector('img')
          if (img) gsap.from(img, { scale: 1.12, duration: 1.6, clearProps: 'transform', scrollTrigger: trigger })
        })
      })

      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        gsap.utils.toArray<HTMLElement>('[data-drift]', scope.current).forEach((el) => {
          const distance = Number(el.dataset.drift)
          gsap.fromTo(
            el,
            { y: distance },
            {
              y: -distance,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
            },
          )
        })
      })
    },
    { scope },
  )
}
