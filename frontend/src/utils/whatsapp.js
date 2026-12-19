import { site } from '../data/siteConfig'
// Returns a WhatsApp link when a number is configured, otherwise points to the contact section.
export const waLink = (message = 'Hello, I would like to enquire about your products.') =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : '#contact'
export const waIsConfigured = () => Boolean(site.whatsapp)
export const scrollToId = (id) => {
  if (id === 'solar') window.dispatchEvent(new CustomEvent('fizza:tab', { detail: 'solar' }))
  const el = document.getElementById(id === 'solar' ? 'guide' : id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
