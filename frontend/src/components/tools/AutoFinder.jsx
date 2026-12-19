import { useState } from 'react'
import { MessageCircle, Info } from 'lucide-react'
import { waLink } from '../../utils/whatsapp'
export default function AutoFinder() {
  const [f, setF] = useState({ type: 'Car', make: '', model: '', year: '', fuel: 'Petrol' })
  const [done, setDone] = useState(false)
  const up = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setDone(false) }
  const msg = `Hello, I need a battery for my ${f.type}: ${f.make} ${f.model} ${f.year} (${f.fuel}). Please advise.`
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Vehicle type<select className="field mt-2" value={f.type} onChange={up('type')}>{['Bike', 'Scooter', 'Car', 'SUV', 'Tractor', 'Commercial vehicle'].map((t) => <option key={t}>{t}</option>)}</select></label>
        <label className="text-sm font-semibold">Fuel type<select className="field mt-2" value={f.fuel} onChange={up('fuel')}>{['Petrol', 'Diesel', 'CNG', 'Electric'].map((t) => <option key={t}>{t}</option>)}</select></label>
        <label className="text-sm font-semibold">Manufacturer<input required className="field mt-2" value={f.make} onChange={up('make')} placeholder="Type your vehicle maker" /></label>
        <label className="text-sm font-semibold">Model<input required className="field mt-2" value={f.model} onChange={up('model')} placeholder="Type your vehicle model" /></label>
        <label className="text-sm font-semibold">Manufacturing year<input required inputMode="numeric" pattern="[0-9]{4}" maxLength={4} className="field mt-2" value={f.year} onChange={up('year')} placeholder="e.g. 2018" /></label>
        <div className="flex items-end"><button className="btn-primary w-full">Find battery</button></div>
      </form>
      <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
        <h4 className="font-display font-bold">Compatible batteries</h4>
        {!done ? <p className="mt-4 text-white/70">Enter your vehicle details to check for a matching battery.</p> : (
          <>
            <p className="mt-4 flex gap-2 text-white/85"><Info className="mt-0.5 shrink-0 text-solar" size={18} />We have no verified fitment record for this vehicle yet, and we never guess battery compatibility.</p>
            <p className="mt-3 text-sm text-white/65">Send us your vehicle details or a photo of your existing battery and the showroom will confirm the right one.</p>
            <a href={waLink(msg)} className="btn-solar mt-5"><MessageCircle size={16} />Ask the showroom</a>
          </>)}
        <p className="mt-6 text-xs text-white/50">Fitment records (capacity, voltage, terminal and size) will be managed from the admin dashboard.</p>
      </div>
    </div>
  )
}
