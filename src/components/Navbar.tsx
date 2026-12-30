import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../config/site'
import { messages, whatsappUrl } from '../lib/whatsapp'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Past the phone layout the overlay has no close affordance, so shut it.
  useEffect(() => {
    const wide = matchMedia('(min-width: 1024px)')
    const close = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  const { contextSafe } = useGSAP({ scope: menu })

  const openMenu = contextSafe(() => {
    const el = menu.current
    if (!el || el.open) return
    gsap.killTweensOf(el)
    el.showModal()
    document.documentElement.style.overflow = 'hidden'
    if (!matchMedia(MOTION_OK).matches) return
    gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7 })
    gsap.from('[data-menu-item]', { y: 28, opacity: 0, duration: 0.7, stagger: 0.05, delay: 0.12 })
  })

  const closeMenu = contextSafe(() => {
    const el = menu.current
    if (!el?.open) return
    if (!matchMedia(MOTION_OK).matches) return el.close()
    gsap.killTweensOf(el)
    gsap.to(el, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.4,
      ease: 'power3.inOut',
      onComplete: () => el.close(),
    })
  })

  const onClosed = () => {
    document.documentElement.style.overflow = ''
    if (menu.current) gsap.set(menu.current, { clearProps: 'clipPath' })
  }

  // The page is locked while the menu is open, so unlock before travelling.
  const go = () => {
    document.documentElement.style.overflow = ''
    closeMenu()
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ease-silk ${
        scrolled
          ? 'bg-ivory text-espresso shadow-rule'
          : 'text-ivory'
      }`}
    >
      <nav aria-label="Main" className="shell flex h-20 items-center justify-between gap-6">
        <a href="#home" className="wordmark flex min-h-11 items-center text-xl lg:w-56">
          MAISON DOUCE
        </a>

        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link link-quiet">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 lg:w-56 lg:justify-end">
          <a
            href={whatsappUrl(messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn hidden min-h-11 px-6 py-2 sm:inline-flex ${scrolled ? 'btn-cocoa' : 'btn-ivory'}`}
          >
            Order Now
          </a>
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="-mr-2.5 grid size-11 place-items-center lg:hidden"
          >
            <Menu size={24} strokeWidth={1.25} aria-hidden />
          </button>
        </div>
      </nav>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClose={onClosed}
        onCancel={(e) => {
          e.preventDefault()
          closeMenu()
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-espresso text-ivory open:flex open:flex-col"
      >
        <div className="shell flex h-20 shrink-0 items-center justify-between">
          <span className="wordmark text-xl">MAISON DOUCE</span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="-mr-2.5 grid size-11 place-items-center"
          >
            <X size={24} strokeWidth={1.25} aria-hidden />
          </button>
        </div>
        <div className="shell flex grow flex-col justify-between gap-10 overflow-y-auto pt-6 pb-10">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} data-menu-item className="border-b border-ivory/15">
                <a href={link.href} onClick={go} className="block py-4 font-display text-5xl leading-tight">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            data-menu-item
            href={whatsappUrl(messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ivory w-full"
          >
            Order Now
          </a>
        </div>
      </dialog>
    </header>
  )
}
