import { Component, lazy, Suspense, useCallback, useRef, useState, type ReactNode } from 'react'
import { site } from '../config/site'
import { heroDesserts } from '../data/hero'
import { useHeroMode } from '../hooks/useHeroMode'
import { gsap, MOTION_OK, SplitText, useGSAP } from '../lib/gsap'

const Hero3D = lazy(() => import('./Hero3D'))

/** If WebGL or a texture fails, the hero falls back to stills instead of breaking. */
class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function HeroStill() {
  return (
    <div aria-hidden className="absolute inset-0 [container-type:size]">
      {heroDesserts.map(({ id, wide, narrow, tilt }) =>
        [
          { place: narrow, show: 'lg:hidden' },
          { place: wide, show: 'hidden lg:block' },
        ].map(
          ({ place, show }) =>
            place && (
              <img
                key={id + show}
                src={`${import.meta.env.BASE_URL}images/${id}.webp`}
                alt=""
                width={900}
                height={900}
                decoding="async"
                className={`absolute -translate-x-1/2 -translate-y-1/2 drop-shadow-dessert ${show}`}
                style={{
                  left: `${50 + place.x * 100}%`,
                  top: `${50 - place.y * 100}%`,
                  width: `${place.size * 100}cqmin`,
                  height: 'auto',
                  rotate: `${-tilt}rad`,
                }}
              />
            ),
        ),
      )}
    </div>
  )
}

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const scroll = useRef(0)
  const { mode, downgrade } = useHeroMode()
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
      {mode === 'static' ? (
        <HeroStill />
      ) : (
        <SceneBoundary onError={downgrade}>
          <Suspense fallback={null}>
            <Hero3D key={mode} light={mode === 'light'} scroll={scroll} onReady={onReady} onSlow={downgrade} />
          </Suspense>
          <div
            role="status"
            className={`pointer-events-none absolute top-[28%] left-1/2 w-40 -translate-x-1/2 text-center text-sm transition-opacity duration-700 lg:top-1/2 lg:left-[74%] ${
              ready ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {!ready && 'Setting the table'}
            <span className="mt-3 block h-px overflow-hidden bg-ivory/20">
              {!ready && <span className="block h-full animate-[load_1.6s_ease-in-out_infinite] bg-ivory" />}
            </span>
          </div>
        </SceneBoundary>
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
