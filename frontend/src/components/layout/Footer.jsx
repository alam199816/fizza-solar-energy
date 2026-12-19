import Logo from '../Logo'
import { site, navLinks } from '../../data/siteConfig'
import { categories } from '../../data/sampleData'
import { scrollToId } from '../../utils/whatsapp'
export default function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      <div className="wrap grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed">Inverters, batteries, solar and electrical products, with help choosing what suits your home or shop.</p>
        </div>
        <div><h3 className="mb-3 font-display font-semibold text-white">Explore</h3>
          <ul className="space-y-2 text-sm">{navLinks.map(([l, id]) => <li key={id}><button onClick={() => scrollToId(id)} className="hover:text-solar">{l}</button></li>)}</ul></div>
        <div><h3 className="mb-3 font-display font-semibold text-white">Categories</h3>
          <ul className="space-y-2 text-sm">{categories.map((c) => <li key={c.id}><button onClick={() => scrollToId('products')} className="hover:text-solar">{c.title}</button></li>)}</ul></div>
        <div><h3 className="mb-3 font-display font-semibold text-white">Visit us</h3>
          <p className="text-sm leading-relaxed">{site.address}</p>
          <p className="mt-2 text-sm">{site.phone || 'Phone: to be added'}</p></div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} {site.name}. Privacy policy and terms pages arrive in a later phase.
      </div>
    </footer>
  )
}
