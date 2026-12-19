import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { offers as sampleOffers } from '../../data/sampleData'
import { waLink } from '../../utils/whatsapp'
import { assetUrl } from '../../services/api'
import useList from '../../hooks/useList'
import SectionHeading from '../ui/SectionHeading'
const today = () => new Date().toISOString().slice(0, 10)
const sampleActive = sampleOffers.filter((o) => o.start <= today() && o.end >= today())   // sample offers also respect dates
const TONES = ['from-electric to-navy-700', 'from-navy-700 to-navy', 'from-navy to-electric']
// The backend already returns only active offers inside their dates.
const normalize = (o, i) => ({ id: o.id, title: o.title, text: o.description, start: o.start_date, end: o.end_date, terms: o.terms, cta: o.cta_text, link: o.cta_link, image: o.image_url, tone: TONES[i % TONES.length] })
const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '')

export default function Offers() {
  const active = useList('/offers', sampleActive, normalize)
  const demo = active.some((o) => o.demo)
  const [i, setI] = useState(0)
  useEffect(() => { setI(0) }, [active.length])
  useEffect(() => { if (active.length < 2) return; const t = setInterval(() => setI((n) => (n + 1) % active.length), 6000); return () => clearInterval(t) }, [active.length])
  if (!active.length) return null
  const o = active[i] || active[0]
  const light = !o.tone?.includes('text-navy')
  const bg = o.image ? { backgroundImage: `linear-gradient(90deg, rgba(11,23,54,.88), rgba(11,23,54,.3)), url(${assetUrl(o.image)})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined
  return (
    <section id="offers" className="py-20">
      <div className="wrap">
        <SectionHeading title="Offers at the showroom" text={demo ? 'Sample offers shown to demonstrate scheduling. Add real offers from the admin panel.' : 'Current offers. Visit the showroom or message us to know more.'} />
        <div className="relative overflow-hidden rounded-[2rem]">
          <AnimatePresence mode="wait">
            <motion.div key={o.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }} style={bg}
              className={`${o.image ? '' : `bg-gradient-to-br ${o.tone}`} p-8 sm:p-14 ${o.image || light ? 'text-white' : ''}`}>
              {(o.start || o.end) && <p className="text-sm font-semibold opacity-80">{o.start ? `Valid ${fmt(o.start)}` : 'Valid'}{o.end ? ` to ${fmt(o.end)}` : ''}</p>}
              <h3 className="mt-3 max-w-xl font-display text-3xl font-extrabold sm:text-4xl">{o.title}</h3>
              {o.text && <p className="mt-3 max-w-xl text-lg opacity-90">{o.text}</p>}
              {o.cta && <a href={o.link || waLink(`Hello, I am interested in: ${o.title}`)} className="btn mt-7 bg-white text-navy hover:bg-mist">{o.cta}</a>}
              {o.terms && <p className="mt-6 text-xs opacity-75">{o.terms}</p>}
            </motion.div>
          </AnimatePresence>
          {active.length > 1 && (
            <div className="absolute bottom-5 right-5 flex items-center gap-2">
              <button aria-label="Previous offer" onClick={() => setI((i - 1 + active.length) % active.length)} className="glass rounded-full p-2 text-white"><ChevronLeft size={18} /></button>
              {active.map((a, n) => <button key={a.id} aria-label={`Offer ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-white' : 'w-2 bg-white/50'}`} />)}
              <button aria-label="Next offer" onClick={() => setI((i + 1) % active.length)} className="glass rounded-full p-2 text-white"><ChevronRight size={18} /></button>
            </div>)}
        </div>
      </div>
    </section>
  )
}
