import * as Icons from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '../../data/sampleData'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { scrollToId } from '../../utils/whatsapp'
export default function Categories({ onPick }) {
  return (
    <section className="bg-mist py-20">
      <div className="wrap">
        <SectionHeading title="What you can find at the showroom" text="Four product areas, all under one roof. Not sure what you need? Use the guide further down." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => { const Icon = Icons[c.icon]; return (
            <Reveal key={c.id} delay={i * 0.06}>
              <button onClick={() => { onPick(c.id); scrollToId('products') }} className="group h-full w-full rounded-3xl bg-white p-6 text-left shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-solar transition group-hover:bg-electric group-hover:text-white"><Icon size={26} /></span>
                <h3 className="mt-5 font-display text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{c.text}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric">See products <ArrowUpRight size={15} /></span>
              </button>
            </Reveal>) })}
        </div>
      </div>
    </section>
  )
}
