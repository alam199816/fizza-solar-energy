import { useState } from 'react'
import { Minus, Plus, MessageCircle } from 'lucide-react'
import { calcConfig, inverterEstimate } from '../../utils/calculators'
import { waLink } from '../../utils/whatsapp'
export default function InverterCalculator() {
  const [qty, setQty] = useState({ fan: 2, led: 4, tv: 1, router: 1, laptop: 1 })
  const [hours, setHours] = useState(3)
  const set = (id, d) => setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] || 0) + d) }))
  const r = inverterEstimate(qty, hours)
  const msg = r && `Hello, my estimated load is ${r.load}W for ${hours} hours backup. Suggested about ${r.va}VA inverter, ${r.systemV}V system, ~${r.ah}Ah battery. Please advise.`
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <h4 className="font-display font-bold">Select your appliances</h4>
        <ul className="mt-4 divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white">
          {calcConfig.appliances.map((a) => (
            <li key={a.id} className="flex items-center justify-between px-4 py-3">
              <span><span className="font-semibold">{a.name}</span><span className="ml-2 text-xs text-navy/55">about {a.w}W each</span></span>
              <span className="flex items-center gap-2">
                <button aria-label={`Fewer ${a.name}`} onClick={() => set(a.id, -1)} className="grid h-8 w-8 place-items-center rounded-lg bg-mist hover:bg-electric hover:text-white"><Minus size={14} /></button>
                <span className="w-6 text-center font-semibold" aria-live="polite">{qty[a.id] || 0}</span>
                <button aria-label={`More ${a.name}`} onClick={() => set(a.id, 1)} className="grid h-8 w-8 place-items-center rounded-lg bg-mist hover:bg-electric hover:text-white"><Plus size={14} /></button>
              </span>
            </li>))}
        </ul>
        <label className="mt-5 block text-sm font-semibold">Backup needed
          <select value={hours} onChange={(e) => setHours(+e.target.value)} className="field mt-2">
            {[1, 2, 3, 4, 6, 8].map((h) => <option key={h} value={h}>{h} hour{h > 1 ? 's' : ''}</option>)}
          </select></label>
      </div>
      <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
        <h4 className="font-display font-bold">Your estimate</h4>
        {!r ? <p className="mt-4 text-white/70">Add at least one appliance to see a recommendation.</p> : (
          <>
            <p className="mt-4 text-white/80">Your selected appliances use about <b className="text-solar">{r.load}W</b>. An inverter of around <b className="text-solar">{r.va}VA</b> on a <b className="text-solar">{r.systemV}V</b> system should suit that load.</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {[['Battery energy', `~${r.wh} Wh`], ['Battery capacity', `~${r.ah} Ah at ${r.systemV}V`], ['Configuration', `${r.batteries} × ${calcConfig.batteryVoltage}V ${calcConfig.batteryAh}Ah`], ['Backup target', `${hours} h`]].map(([k, v]) => (
                <div key={k} className="glass rounded-xl p-3"><dt className="text-white/60">{k}</dt><dd className="font-semibold">{v}</dd></div>))}
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-white/60">This is an estimate, not guaranteed performance. Real backup depends on battery age, condition, temperature and load. The showroom confirms compatibility before you buy.</p>
            <div className="mt-5 flex flex-wrap gap-2"><a href="#contact" className="btn-solar">Request a quotation</a><a href={waLink(msg)} className="btn-ghost"><MessageCircle size={16} />Send to WhatsApp</a></div>
          </>)}
      </div>
    </div>
  )
}
