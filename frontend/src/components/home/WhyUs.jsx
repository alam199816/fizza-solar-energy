import { Layers, Compass, Wrench, Sun, Store, HeartHandshake } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
const items = [
  [Layers, 'Many categories', 'Batteries, inverters, solar and appliances in one place.'],
  [Compass, 'Help choosing', 'We explain what suits your home, shop or vehicle.'],
  [Wrench, 'Battery and inverter guidance', 'Sizing advice based on the appliances you actually run.'],
  [Sun, 'Solar guidance', 'Talk through rooftop solar before you commit.'],
  [Store, 'Local showroom', 'Come in, see the products and ask questions in person.'],
  [HeartHandshake, 'Customer assistance', 'We help route complaints to the right brand support.']
]
export default function WhyUs() {
  return (
    <section id="about" className="py-20">
      <div className="wrap grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading title="Why customers visit Fizza" text="Fizza Battery and Solar Solutions is a showroom on Madhuban Road, Ghosi. We help local homes and shops pick power products that fit." />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {items.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-navy/10 p-5">
                <Icon className="text-electric" size={24} />
                <h3 className="mt-3 font-display font-bold">{t}</h3>
                <p className="mt-1 text-sm text-navy/65">{d}</p>
              </div>
            </Reveal>))}
        </div>
      </div>
    </section>
  )
}
