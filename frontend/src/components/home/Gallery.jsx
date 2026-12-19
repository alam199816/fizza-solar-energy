import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ImageIcon, Play } from 'lucide-react'
import { gallery as sampleGallery } from '../../data/sampleData'
import { assetUrl } from '../../services/api'
import useList from '../../hooks/useList'
import SectionHeading from '../ui/SectionHeading'
const tones = ['from-electric to-navy', 'from-navy-700 to-navy', 'from-solar/90 to-orange-400', 'from-navy to-electric', 'from-electric to-navy-700', 'from-navy-800 to-electric']
const SPANS = ['row-span-2', '', '', 'col-span-2', '', '']
const normalize = (g, i) => ({ id: g.id, title: g.title, tag: g.category, type: g.media_type, url: g.url, span: SPANS[i % 6] })

export default function Gallery() {
  const items = useList('/gallery', sampleGallery, normalize)
  const demo = items.some((g) => g.demo)
  const [sel, setSel] = useState(null)
  useEffect(() => { const k = (e) => e.key === 'Escape' && setSel(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <section id="gallery" className="bg-navy py-20">
      <div className="wrap">
        <SectionHeading light title="Inside the showroom" text={demo ? 'Placeholder tiles. Upload real showroom photos and videos from the admin panel.' : 'Photos and videos from our showroom.'} />
        <div className="grid auto-rows-[170px] grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((g, i) => (
            <button key={g.id} onClick={() => setSel(g)} className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${tones[i % 6]} ${g.span || ''} text-left`}>
              {g.url && g.type === 'video' ? <video src={assetUrl(g.url)} muted preload="metadata" className="h-full w-full object-cover" />
                : g.url ? <img src={assetUrl(g.url)} alt={g.title} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
                : <ImageIcon className="absolute right-3 top-3 text-white/40" size={20} />}
              {g.type === 'video' && <Play className="absolute right-3 top-3 text-white" size={22} fill="white" />}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-4 text-sm font-semibold text-white">{g.title}{g.demo && <span className="block text-xs font-normal text-white/70">{g.tag} · sample</span>}</span>
            </button>))}
        </div>
      </div>
      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)} role="dialog" aria-modal="true" aria-label={sel.title} className="fixed inset-0 z-[90] grid place-items-center bg-black/85 p-5 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-4xl">
              {sel.url && sel.type === 'video' ? <video src={assetUrl(sel.url)} controls autoPlay className="max-h-[80vh] w-full rounded-2xl bg-black" />
                : sel.url ? <img src={assetUrl(sel.url)} alt={sel.title} className="max-h-[80vh] w-full rounded-2xl object-contain" />
                : <div className="grid aspect-[4/3] place-items-center rounded-3xl bg-gradient-to-br from-electric to-navy-800 text-center text-white"><div><ImageIcon size={48} className="mx-auto text-solar" /><p className="mt-3 font-display text-2xl font-bold">{sel.title}</p><p className="text-sm text-white/70">Sample tile. A real photo opens here.</p></div></div>}
              <p className="mt-3 text-center text-white">{sel.title}</p>
              <button onClick={() => setSel(null)} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-black/50 p-2 text-white"><X size={18} /></button>
            </motion.div>
          </motion.div>)}
      </AnimatePresence>
    </section>
  )
}
