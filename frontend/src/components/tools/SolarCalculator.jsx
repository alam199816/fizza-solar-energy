import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { solarEstimate } from '../../utils/calculators'
import { waLink } from '../../utils/whatsapp'
export default function SolarCalculator() {
  const [f, setF] = useState({ units: '', bill: '', purpose: 'Home', type: 'hybrid', backup: true })
  const up = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const r = solarEstimate(f)
  const msg = r && `Hello, I want a solar quote for my ${f.purpose}. Estimate: about ${r.kw}kW (${r.panels} panels), ${f.type} system. Please advise.`
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Monthly units (kWh)<input inputMode="numeric" className="field mt-2" value={f.units} onChange={up('units')} placeholder="If you know it" /></label>
        <label className="text-sm font-semibold">Monthly bill in ₹ (optional)<input inputMode="numeric" className="field mt-2" value={f.bill} onChange={up('bill')} placeholder="Used if units are blank" /></label>
        <label className="text-sm font-semibold">Purpose<select className="field mt-2" value={f.purpose} onChange={up('purpose')}>{['Home', 'Shop', 'Office', 'Commercial'].map((t) => <option key={t}>{t}</option>)}</select></label>
        <label className="text-sm font-semibold">System type<select className="field mt-2" value={f.type} onChange={up('type')}><option value="on-grid">On-grid</option><option value="off-grid">Off-grid</option><option value="hybrid">Hybrid</option></select></label>
        <label className="flex items-center gap-3 text-sm font-semibold sm:col-span-2"><input type="checkbox" className="h-5 w-5 accent-electric" checked={f.backup} onChange={up('backup')} />I want battery backup</label>
      </div>
      <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
        <h4 className="font-display font-bold">Your estimate</h4>
        {!r ? <p className="mt-4 text-white/70">Enter your monthly units or bill to see a rough system size.</p> : (
          <>
            <p className="mt-4 text-white/80">A system of around <b className="text-solar">{r.kw} kW</b> may suit your usage.</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {[['Panels', `~${r.panels}`], ['Roof area', `~${r.area} m²`], ['System type', f.type], ['Battery', r.needsBattery ? 'Needed' : 'Not needed']].map(([k, v]) => (
                <div key={k} className="glass rounded-xl p-3"><dt className="text-white/60">{k}</dt><dd className="font-semibold capitalize">{v}</dd></div>))}
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-white/60">Rough sizing only. We do not promise savings, subsidy eligibility or exact generation. Final sizing needs a site assessment.</p>
            <div className="mt-5 flex flex-wrap gap-2"><a href="#contact" className="btn-solar">Request a site visit</a><a href={waLink(msg)} className="btn-ghost"><MessageCircle size={16} />Send to WhatsApp</a></div>
          </>)}
      </div>
    </div>
  )
}
