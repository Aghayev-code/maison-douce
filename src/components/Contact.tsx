import { useRef, type ReactNode } from 'react'
import { isUrl, site, WHATSAPP_NUMBER } from '../config/site'
import { useReveal } from '../hooks/useReveal'
import { messages, whatsappUrl } from '../lib/whatsapp'

export function InstagramLink({ label = 'Instagram' }: { label?: string }) {
  return isUrl(site.instagram) ? (
    <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link inline-block">
      {label}
    </a>
  ) : (
    <span>{site.instagram}</span>
  )
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-cocoa/30 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
      <dt className="text-espresso/80">{term}</dt>
      <dd className="font-display text-2xl leading-snug font-medium [overflow-wrap:anywhere]">{children}</dd>
    </div>
  )
}

export function Contact() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="contact" ref={root} className="bg-beige py-24 lg:py-36">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-5">
        <div className="lg:col-span-5">
          <h2 data-lines className="text-section">
            We'd Love to Hear From You.
          </h2>
          <p className="mt-7 max-w-sm text-lg leading-relaxed">
            Orders and questions both go through WhatsApp. Tell us what you have in mind.
          </p>
          <a
            href={whatsappUrl(messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cocoa mt-9"
          >
            Message on WhatsApp
          </a>
        </div>
        <dl className="border-b border-cocoa/30 lg:col-span-6 lg:col-start-7 lg:self-end">
          <Row term="Location">{site.location}</Row>
          <Row term="Address">{site.address}</Row>
          <Row term="Opening hours">{site.hours}</Row>
          <Row term="Instagram">
            <InstagramLink />
          </Row>
          <Row term="WhatsApp">
            <a href={whatsappUrl(messages.general)} target="_blank" rel="noopener noreferrer" className="link inline-block">
              +{WHATSAPP_NUMBER}
            </a>
          </Row>
        </dl>
      </div>
    </section>
  )
}
