import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import { heroDesserts, heroImage } from '../data/hero'
import { useHeroMode } from '../hooks/useHeroMode'
import { gsap, MOTION_OK, SplitText, useGSAP } from '../lib/gsap'

const Hero3D = lazy(() => import('./Hero3D'))

/** The same composition as still pictures: shown at once, and kept where 3D is not wanted. */
function HeroStill({ wide, hidden }: { wide: boolean; hidden: boolean }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 [container-type:size] motion-safe:animate-[arrive_1.1s_var(--ease-silk)_both] ${hidden ? 'invisible transition-[visibility] delay-500' : ''}`}
    >
      {heroDesserts.map((item) => {
        const place = wide ? item.wide : item.narrow
        return (
          place && (
            <img
              key={item.id}
              src={heroImage(item, wide)}
              crossOrigin="anonymous"
              fetchPriority="high"
              alt=""
              width={900}
              height={900}
              decoding="async"
              className="absolute -translate-x-1/2 -translate-y-1/2 drop-shadow-dessert"
              style={{
                left: `${50 + place.x * 100}%`,
                top: `${50 - place.y * 100}%`,
                width: `${place.size * 100}cqmin`,
                height: 'auto',
                rotate: `${-item.tilt}rad`,
              }}
            />
          )
        )
      })}
    </div>
  )
}

/** True once the page has loaded and the browser is idle, so 3D never delays the first view. */
function useIdle() {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    let timer = 0
    const start = () => {
      timer = window.setTimeout(() => setIdle(true), 200)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      clearTimeout(timer)
    }
  }, [])
  return idle
}

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const scroll = useRef(0)
  const { mode, wide, downgrade } = useHeroMode()
  const idle = useIdle()
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        SplitText.create('h1', {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          linesClass: 'pb-[0.14em] -mb-[0.14em]',
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.4, stagger: 0.12, delay: 0.15 }),
        })
        gsap.from('[data-hero-copy]', { opacity: 0, y: 20, duration: 1.2, stagger: 0.1, delay: 0.55 })
        // The next section slides over the pinned hero while its copy recedes.
        gsap.to('[data-hero-text]', {
          y: -90,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { start: 0, end: () => window.innerHeight * 0.7, scrub: true },
        })
        gsap.to(scroll, {
          current: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: 0.6 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section
      aria-label="Introduction"
      ref={root}
      className="sticky top-0 z-0 h-svh min-h-[40rem] overflow-hidden bg-cocoa text-ivory lg:min-h-[36rem]"
    >
      <HeroStill wide={wide} hidden={ready && mode !== 'static'} />
      {mode !== 'static' && idle && (
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <Suspense fallback={null}>
            <Hero3D key={mode} light={mode === 'light'} scroll={scroll} onReady={onReady} onSlow={downgrade} />
          </Suspense>
        </div>
      )}

      <div className="shell pointer-events-none relative flex h-full flex-col justify-end pb-10 lg:justify-center lg:pt-16 lg:pb-0">
        <div data-hero-text className="pointer-events-auto max-w-[36rem] lg:max-w-[46%]">
          <h1 className="text-hero">{site.tagline}</h1>
          <p data-hero-copy className="mt-5 max-w-[26rem] text-lg leading-relaxed lg:mt-7">
            Discover a world where timeless French artistry meets the finest ingredients.
          </p>
          <div data-hero-copy className="mt-7 flex flex-wrap gap-3 lg:mt-10">
            <a href="#collection" className="btn btn-ivory grow sm:grow-0">
              Explore Collection
            </a>
            <a href="#story" className="btn btn-line grow sm:grow-0">
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
