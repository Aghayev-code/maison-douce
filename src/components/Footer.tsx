import { ArrowUp } from 'lucide-react'
import { isUrl, navLinks, site } from '../config/site'
import credits from '../data/credits.json'
import { messages, whatsappUrl } from '../lib/whatsapp'
import { InstagramLink } from './Contact'

type Credit = { image: string; author: string; license: string; page: string }

export function Footer() {
  const photoCredits = credits as Credit[]

  return (
    <footer className="bg-espresso text-ivory">
      <div className="shell pt-20 pb-10 lg:pt-28">
        <p className="wordmark text-[clamp(1.9rem,8.6vw,8.25rem)] leading-none">MAISON DOUCE</p>

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-5 lg:mt-20">
          <p className="max-w-sm text-lg leading-relaxed text-ivory/85 md:col-span-6">
            Cakes, pastries, macarons and chocolates in the French tradition, imagined for Baku.
          </p>
          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="-my-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="group inline-block py-2">
                    <span className="link link-quiet group-hover:bg-size-[100%_1px]">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="-my-2 md:col-span-3">
            <li>
              <a href={whatsappUrl(messages.general)} target="_blank" rel="noopener noreferrer" className="group inline-block py-2">
                <span className="link link-quiet group-hover:bg-size-[100%_1px]">WhatsApp</span>
              </a>
            </li>
            <li className="py-2 text-ivory/85">
              {!isUrl(site.instagram) && 'Instagram: '}
              <InstagramLink />
            </li>
            <li>
              <a href="#contact" className="group inline-block py-2">
                <span className="link link-quiet group-hover:bg-size-[100%_1px]">Contact</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-ivory/20 pt-6 text-[0.9375rem] text-ivory/80 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Maison Douce. A demonstration website: products and prices are samples.</p>
          <a href="#home" className="flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap text-ivory">
            <span className="link">Back to top</span>
            <ArrowUp size={18} strokeWidth={1.25} aria-hidden />
          </a>
        </div>

        {photoCredits.length > 0 && (
          <details className="mt-4 text-sm text-ivory/75">
            <summary className="inline-block min-h-11 cursor-pointer py-3">Photograph credits</summary>
            <ul data-credits className="mt-2 columns-1 gap-8 sm:columns-2 lg:columns-3">
              {photoCredits.map((c) => (
                <li key={c.page} className="mb-2 break-inside-avoid">
                  <a href={c.page} target="_blank" rel="noopener noreferrer" className="link link-quiet">
                    {c.author}
                  </a>
                  , {c.license}, cropped
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </footer>
  )
}
