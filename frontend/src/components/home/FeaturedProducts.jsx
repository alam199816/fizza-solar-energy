import { BatteryCharging, Car, Sun, Plug, MessageCircle } from 'lucide-react'
import { products as sampleProducts, categories } from '../../data/sampleData'
import { waLink } from '../../utils/whatsapp'
import { assetUrl } from '../../services/api'
import useList from '../../hooks/useList'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
const icons = { inverter: BatteryCharging, auto: Car, solar: Sun, appliances: Plug }
const normalize = (p) => ({ ...p, text: p.description })

export default function FeaturedProducts({ filter, setFilter }) {
  const all = useList('/products', sampleProducts, normalize)
  const demo = all.some((p) => p.demo)
  const list = filter === 'all' ? all : all.filter((p) => p.category === filter)
  return (
    <section id="products" className="bg-mist py-20">
      <div className="wrap">
        <SectionHeading title="Featured products" text={demo ? 'Demonstration items for layout only. Add your real products from the admin panel.' : 'Ask us about any product. We will help you choose the right one.'} />
        <div className="mb-8 flex flex-wrap gap-2">
          {[{ id: 'all', title: 'All' }, ...categories].map((c) => (
            <button key={c.id} onClick={() => setFilter(c.id)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === c.id ? 'bg-navy text-white' : 'bg-white text-navy/70 hover:text-electric'}`}>{c.title}</button>))}
        </div>
        {!list.length && <p className="rounded-2xl bg-white p-8 text-center text-navy/60">No products in this category yet. Please ask us on WhatsApp.</p>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => { const Icon = icons[p.category] || Plug; return (
            <Reveal key={p.id} delay={i * 0.05}>
              <article className="group overflow-hidden rounded-3xl bg-white shadow-card transition hover:-translate-y-1">
                <div className={`relative grid aspect-[4/3] w-full place-items-center overflow-hidden ${p.image_url ? 'bg-white' : 'bg-gradient-to-br from-navy to-electric'}`}>
                  {p.image_url ? <img src={assetUrl(p.image_url)} alt={p.name} loading="lazy" className="h-full w-full object-cover object-center" /> : <Icon size={64} className="text-solar transition group-hover:scale-110" />}
                  {p.demo && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-navy">Demo item</span>}
                </div>
                <div className="p-5">
                  {p.brand && <p className="text-xs font-semibold text-electric">{p.brand}</p>}
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug">{p.name}</h3>
                  {p.text && <p className="mt-2 text-sm text-navy/65">{p.text}</p>}
                  <ul className="mt-3 flex flex-wrap gap-1.5">{(p.specs || []).map((s) => <li key={s} className="rounded-md bg-mist px-2 py-1 text-xs font-medium">{s}</li>)}</ul>
                  <div className="mt-5 flex gap-2">
                    <a href="#contact" className="btn-primary flex-1 !py-2.5">Enquire now</a>
                    <a href={waLink(`Hello, I would like to enquire about: ${p.name}`)} target="_blank" rel="noreferrer" aria-label={`WhatsApp enquiry for ${p.name}`} className="btn-outline !px-3"><MessageCircle size={18} /></a>
                  </div>
                </div>
              </article>
            </Reveal>) })}
        </div>
      </div>
    </section>
  )
}
