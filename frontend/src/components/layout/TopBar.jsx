import { Phone, MapPin, Clock, MessageCircle, Zap } from 'lucide-react'
import { site } from '../../data/siteConfig'
import { waLink } from '../../utils/whatsapp'

// Unset details (phone, hours) are hidden in production and shown as hints in development.
const dev = import.meta.env.DEV
const Cell = ({ icon: Icon, color = 'text-solar', children, className = '' }) => (
  <span className={`flex items-center gap-2 whitespace-nowrap border-white/20 lg:border-l lg:pl-5 first:border-0 first:pl-0 ${className}`}><Icon size={18} className={color} />{children}</span>
)
export default function TopBar() {
  return (
    <div className="bg-[#071540] text-[13px] text-white/90">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5">
        <div className="flex min-w-0 items-center gap-5 py-3">
          {(site.phone || dev) && <Cell icon={Phone} className="hidden md:flex">{site.phone ? <a href={`tel:${site.phone}`} className="hover:text-white">{site.phone}</a> : <span className="text-white/40">Phone: set in siteConfig.js</span>}</Cell>}
          <Cell icon={MessageCircle} color="text-[#25D366]" className="hidden md:flex"><a href={waLink()} className="hover:text-white">Chat on WhatsApp</a></Cell>
          <Cell icon={MapPin}><span className="truncate">{site.address.replace(', India', '').replace('Uttar Pradesh', 'U.P.')}</span></Cell>
          {(site.hours || dev) && <Cell icon={Clock} className="hidden xl:flex">{site.hours || <span className="text-white/40">Hours: set in siteConfig.js</span>}</Cell>}
        </div>
        <span className="hidden shrink-0 items-center gap-2 rounded-b-2xl bg-solar px-4 py-2 font-bold text-navy lg:flex"><Zap size={16} fill="#0B1736" />Power Your Home with Reliable Energy!</span>
      </div>
    </div>
  )
}
