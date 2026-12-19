import { useEffect, useState } from 'react'
import { BatteryCharging, Car, Sun } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import InverterCalculator from '../tools/InverterCalculator'
import AutoFinder from '../tools/AutoFinder'
import SolarCalculator from '../tools/SolarCalculator'
const tabs = [['inverter', 'Home inverter & battery', BatteryCharging], ['auto', 'Automotive battery finder', Car], ['solar', 'Solar system', Sun]]
export default function Tools() {
  const [tab, setTab] = useState('inverter')
  useEffect(() => { const h = (e) => setTab(e.detail); window.addEventListener('fizza:tab', h); return () => window.removeEventListener('fizza:tab', h) }, [])
  return (
    <section id="guide" className="py-20">
      <div className="wrap">
        <SectionHeading title="Find out what you need" text="Three simple tools. Answer a few questions and get a plain-language estimate you can send to the showroom." />
        <div role="tablist" className="mb-8 grid gap-3 sm:grid-cols-3">
          {tabs.map(([id, label, Icon]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left font-display font-bold transition ${tab === id ? 'border-electric bg-electric text-white shadow-glow' : 'border-navy/10 hover:border-electric'}`}>
              <Icon size={22} className={tab === id ? 'text-solar' : 'text-electric'} />{label}</button>))}
        </div>
        {tab === 'inverter' && <InverterCalculator />}
        {tab === 'auto' && <AutoFinder />}
        {tab === 'solar' && <SolarCalculator />}
      </div>
    </section>
  )
}
