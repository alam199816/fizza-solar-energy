import { useEffect } from 'react'
import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, Gift, Image, MessageSquare, AlertCircle, Settings as Cog, LogOut, ExternalLink } from 'lucide-react'
import { TOKEN_KEY } from '../services/api'

const links = [['/admin', 'Dashboard', LayoutDashboard, true], ['/admin/products', 'Products', Package], ['/admin/offers', 'Offers', Gift], ['/admin/gallery', 'Gallery', Image],
  ['/admin/enquiries', 'Enquiries', MessageSquare], ['/admin/complaints', 'Complaints', AlertCircle], ['/admin/settings', 'Settings', Cog]]

export default function AdminLayout() {
  const nav = useNavigate()
  useEffect(() => {   // keep the admin area out of search engines
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m)
    document.title = 'Fizza Admin'
    return () => m.remove()
  }, [])
  if (!localStorage.getItem(TOKEN_KEY)) return <Navigate to="/admin/login" replace />
  const logout = () => { localStorage.removeItem(TOKEN_KEY); nav('/admin/login') }
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 lg:flex">
      <aside className="bg-navy text-white lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0">
        <div className="flex items-center justify-between px-5 py-4 lg:block"><p className="font-display text-xl font-extrabold">Fizza <span className="text-solar">Admin</span></p>
          <button onClick={logout} className="flex items-center gap-1 text-sm text-white/70 hover:text-white lg:hidden"><LogOut size={16} />Log out</button></div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:overflow-visible">
          {links.map(([to, label, Icon, end]) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive ? 'bg-electric text-white' : 'text-white/75 hover:bg-white/10'}`}><Icon size={17} />{label}</NavLink>))}
          <a href="/" target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/75 hover:bg-white/10"><ExternalLink size={17} />View website</a>
          <button onClick={logout} className="hidden w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/75 hover:bg-white/10 lg:flex"><LogOut size={17} />Log out</button>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-8"><Outlet /></main>
    </div>
  )
}
