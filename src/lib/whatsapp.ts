import { WHATSAPP_NUMBER } from '../config/site'

export const messages = {
  product: (name: string) =>
    `Hello! I would like to order the ${name}. Could you please provide more details?`,
  customCake:
    'Hello! I am interested in ordering a custom cake. I would like to discuss the available designs and options.',
  general: 'Hello! I would like to place an order with Maison Douce. Could you please help me?',
}

/** wa.me opens the app on phones and WhatsApp Web or Desktop elsewhere. */
export function whatsappUrl(message: string) {
  const number = WHATSAPP_NUMBER.replace(/[\s+()-]/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const orderUrl = (productName: string) => whatsappUrl(messages.product(productName))
