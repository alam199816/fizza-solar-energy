import { useState } from 'react'
import { ChevronDown, ShieldAlert, PhoneCall } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { troubleshooting } from '../../data/sampleData'
import SectionHeading from '../ui/SectionHeading'
export default function Support() {
  const [open, setOpen] = useState('backup')
  return (
    <section id="support" className="bg-mist py-20">
      <div className="wrap grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SectionHeading title="Battery care and troubleshooting" text="Pick your problem for safe first checks. These are basic steps, not repairs." />
          <div className="space-y-3">
            {troubleshooting.map((t) => (
              <div key={t.id} className="overflow-hidden rounded-2xl bg-white shadow-card">
                <button onClick={() => setOpen(open === t.id ? null : t.id)} aria-expanded={open === t.id} className="flex w-full items-center justify-between p-5 text-left">
                  <span><span className="block font-display font-bold">{t.title}</span><span className="text-sm text-navy/60">{t.symptoms}</span></span>
                  <ChevronDown className={`shrink-0 transition ${open === t.id ? 'rotate-180 text-electric' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === t.id && (
                    <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden px-5">
                      <div className="space-y-2 pb-5 text-sm">{t.steps.map((s) => <li key={s} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-solar" />{s}</li>)}</div>
                    </motion.ul>)}
                </AnimatePresence>
              </div>))}
          </div>
        </div>
        <aside className="space-y-4 lg:col-span-2 lg:mt-24">
          <div className="rounded-3xl border-2 border-red-200 bg-red-50 p-6">
            <h3 className="flex items-center gap-2 font-display font-bold text-red-700"><ShieldAlert size={20} />Stay away if you see these</h3>
            <p className="mt-2 text-sm leading-relaxed text-red-900/80">Swelling, leakage, smoke, overheating or a burning smell. Do not touch the equipment. Switch off power only if you can do it safely, and call qualified service personnel. In case of fire or immediate danger, call emergency services.</p>
            <p className="mt-3 text-xs text-red-900/70">Never open batteries, handle exposed wires, bypass protection or repair an inverter yourself.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card">
            <h3 className="flex items-center gap-2 font-display font-bold"><PhoneCall size={20} className="text-electric" />Brand customer care</h3>
            <p className="mt-2 text-sm text-navy/65">A directory of brand support contacts and a complaint form are coming in Phase 5. Contact numbers will only be shown after the showroom verifies them. For now, ask us at the showroom.</p>
            <a href="#contact" className="btn-outline mt-4">Contact the showroom</a>
          </div>
        </aside>
      </div>
    </section>
  )
}
