import { api } from './api'
import { site } from '../data/siteConfig'
// Loads phone, WhatsApp, address, hours etc. saved by the admin and applies them to the website.
export async function loadSiteSettings() {
  try {
    const { data } = await api.get('/site')
    const s = data.data
    Object.assign(site, { phone: s.phone, whatsapp: s.whatsapp, address: s.address || site.address, hours: s.hours, announcement: s.announcement,
      social: { facebook: s.facebook, instagram: s.instagram, youtube: s.youtube, googleBusiness: s.google_business } })
    return true
  } catch { return false }   // backend offline: keep the defaults from siteConfig.js
}
