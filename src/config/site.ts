/**
 * Every business detail lives here. Values in [square brackets] and the
 * WhatsApp number are placeholders: replace them before going live.
 */
export const WHATSAPP_NUMBER = '994XXXXXXXXX'

export const site = {
  name: 'Maison Douce',
  tagline: 'The Art of Sweet Perfection.',
  statement: 'Every creation tells a story of elegance, passion and exquisite taste.',
  location: 'Baku, Azerbaijan',
  address: '[Replace with actual address]',
  hours: '[Replace with actual hours]',
  /** Until this is a full https:// URL, the site shows the text without a link. */
  instagram: '[Replace with actual Instagram URL]',
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
] as const

export const isUrl = (value: string) => /^https?:\/\//.test(value)
