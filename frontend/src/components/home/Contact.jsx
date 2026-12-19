import { useState } from 'react'
import { MapPin, Phone, Clock, Navigation, MessageCircle, CheckCircle2 } from 'lucide-react'
import { site } from '../../data/siteConfig'
import { api } from '../../services/api'
import { waLink, waIsConfigured } from '../../utils/whatsapp'
import SectionHeading from '../ui/SectionHeading'
export default function Contact() {
  const [f, setF] = useState({ name: '', mobile: '', message: '' })
  const [sent, setSent] = useState(false)
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const q = encodeURIComponent(site.address)
  const [saved, setSaved] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try {
      await api.post('/enquiries', { name: f.name, mobile: f.mobile, message: f.message, source: 'contact-form' })
      setSaved(true); setSent(true)
    } catch (ex) {
      if (ex.response?.status === 400 || ex.response?.status === 429) setErr(ex.response.data.error)   // e.g. invalid mobile number
      else { setSaved(false); setSent(true); if (waIsConfigured()) window.open(waLink(`Hello, I am ${f.name} (${f.mobile}). ${f.message}`), '_blank', 'noopener') }   // server offline: use WhatsApp
    } finally { setBusy(false) }
  }
  return (
    <section id="contact" className="py-20">
      <div className="wrap">
        <SectionHeading title="Visit the showroom or send an enquiry" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <ul className="space-y-4 rounded-3xl bg-mist p-6">
              <li className="flex gap-3"><MapPin className="shrink-0 text-electric" /><span>{site.address}</span></li>
              <li className="flex gap-3"><Phone className="shrink-0 text-electric" />{site.phone ? <a href={`tel:${site.phone}`}>{site.phone}</a> : <span className="text-navy/55">Phone number will be added from admin</span>}</li>
              <li className="flex gap-3"><Clock className="shrink-0 text-electric" /><span className={site.hours ? '' : 'text-navy/55'}>{site.hours || 'Opening hours will be added from admin'}</span></li>
            </ul>
            <div className="overflow-hidden rounded-3xl border border-navy/10">
              <iframe title="Showroom location map" loading="lazy" className="h-72 w-full" src={`https://www.google.com/maps?q=${q}&output=embed`} />
            </div>
            <a className="btn-primary" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}><Navigation size={16} />Get directions</a>
          </div>
          <form onSubmit={submit} className="rounded-3xl bg-navy p-6 text-white sm:p-8">
            <h3 className="font-display text-xl font-bold">Send an enquiry</h3>
            {sent ? (
              <div className="mt-6 flex gap-3 rounded-2xl bg-white/10 p-5"><CheckCircle2 className="shrink-0 text-solar" /><p className="text-sm text-white/85">{saved ? 'Thank you! We have received your enquiry and will contact you soon.' : 'We could not send your enquiry online, so we opened WhatsApp for you instead.'}</p></div>
            ) : (
              <div className="mt-5 space-y-4 text-navy">
                <input required className="field" placeholder="Your name" value={f.name} onChange={up('name')} aria-label="Your name" />
                <input required inputMode="tel" className="field" placeholder="Mobile number" value={f.mobile} onChange={up('mobile')} aria-label="Mobile number" />
                <textarea required rows={4} className="field" placeholder="What are you looking for?" value={f.message} onChange={up('message')} aria-label="Message" />
                {err && <p role="alert" className="rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">{err}</p>}
                <button disabled={busy} className="btn-solar w-full disabled:opacity-60"><MessageCircle size={16} />{busy ? 'Sending…' : 'Send enquiry'}</button>
              </div>)}
          </form>
        </div>
      </div>
    </section>
  )
}
