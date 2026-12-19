import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronDown, MessageCircle, ArrowRight, Home, Users, Package, Sun, Battery, Headphones, Gift, Mail } from 'lucide-react'
import Logo from '../Logo'
import { navMenu } from '../../data/siteConfig'
import { scrollToId, waLink } from '../../utils/whatsapp'

const ICONS = { home: Home, about: Users, products: Package, solar: Sun, guide: Battery, support: Headphones, offers: Gift, contact: Mail }
const SECTION_IDS = ['home', 'about', 'products', 'guide', 'support', 'offers', 'contact']

export default function Navbar() {
  const [drawer, setDrawer] = useState(false)
  const [menu, setMenu] = useState(null)
  const [acc, setAcc] = useState(null)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    SECTION_IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    const onKey = (e) => { if (e.key === 'Escape') { setMenu(null); setDrawer(false) } }
    const onDown = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setMenu(null) }
    window.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDown)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); io.disconnect() }
  }, [])
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [drawer])

  const go = (id, filter) => {
    const wasOpen = drawer
    setDrawer(false); setMenu(null); setActive(id)
    if (filter) window.dispatchEvent(new CustomEvent('fizza:filter', { detail: filter }))
    setTimeout(() => scrollToId(id), wasOpen ? 300 : 0)
  }
  const Cta = ({ className = '' }) => (
    <button onClick={() => go('contact')} className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#2b8cff] to-[#1263e6] px-5 py-2 text-sm font-bold text-white shadow-glow ring-1 ring-white/40 transition hover:brightness-110 ${className}`}>Get a Quote <ArrowRight size={17} /></button>
  )

  return (
    <>
      <header className={`sticky top-0 z-50 bg-[#071540] transition-shadow ${scrolled ? 'shadow-[0_12px_30px_-12px_rgba(0,0,0,.6)]' : ''}`}>
        <motion.div animate={{ paddingTop: scrolled ? 3 : 4, paddingBottom: scrolled ? 5 : 8 }} transition={{ duration: 0.25 }} className="mx-auto max-w-[1500px] px-3 sm:px-5">
          <div className="flex items-center justify-between gap-3 rounded-[22px] border border-white/70 bg-[#e3ecfa]/90 px-4 py-1 shadow-[0_8px_24px_rgba(0,0,0,.3)] backdrop-blur-xl xl:px-6">
            <button onClick={() => go('home')} aria-label="Fizza home" className="shrink-0"><Logo compact /></button>

            <nav ref={navRef} aria-label="Main" className="hidden flex-1 justify-center xl:flex">
              <ul className="flex items-center gap-1">
                {navMenu.map((m) => {
                  const Icon = ICONS[m.id]; const isActive = active === m.id
                  return (
                    <li key={m.label} className="relative" onMouseEnter={() => m.children && setMenu(m.label)} onMouseLeave={() => m.children && setMenu(null)}>
                      <button onClick={() => (m.children ? setMenu(menu === m.label ? null : m.label) : go(m.id))} aria-haspopup={!!m.children} aria-expanded={m.children ? menu === m.label : undefined}
                        className={`relative flex flex-col items-center gap-0.5 rounded-xl px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${isActive ? 'text-white' : 'text-navy hover:bg-white/70 hover:text-electric'}`}>
                        {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#2b8cff] to-[#1263e6] shadow-glow ring-1 ring-white/50" />}
                        <Icon size={18} className="relative" /><span className="relative flex items-center gap-0.5 whitespace-nowrap">{m.label}{m.children && <ChevronDown size={12} className={`transition ${menu === m.label ? 'rotate-180' : ''}`} />}</span>
                      </button>
                      <AnimatePresence>
                        {m.children && menu === m.label && (
                          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.15 }} className="absolute left-1/2 top-full z-10 w-80 -translate-x-1/2 pt-3">
                            <ul className="rounded-2xl border border-navy/10 bg-white p-2 shadow-card">
                              {m.children.map((c) => (
                                <li key={c.label}><button onClick={() => go(c.id, c.filter)} className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-mist">
                                  <span><span className="block text-sm font-semibold text-navy">{c.label}</span><span className="block text-xs text-navy/55">{c.desc}</span></span>
                                  <ArrowRight size={14} className="text-electric opacity-0 transition group-hover:opacity-100" /></button></li>))}
                            </ul>
                          </motion.div>)}
                      </AnimatePresence>
                    </li>)
                })}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <Cta className="!px-4 !py-2 sm:!px-5" />
              <button className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 xl:hidden" onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer}><Menu size={20} /></button>
            </div>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div key="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[70] bg-navy/60 backdrop-blur-sm xl:hidden" />
            <motion.aside key="dr" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }} role="dialog" aria-modal="true" aria-label="Menu"
              className="fixed right-0 top-0 z-[80] flex h-full w-[88%] max-w-sm flex-col bg-white xl:hidden">
              <div className="flex h-20 items-center justify-between border-b border-navy/10 px-5"><Logo /><button onClick={() => setDrawer(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-lg bg-mist"><X size={20} /></button></div>
              <ul className="flex-1 overflow-y-auto px-3 py-3">
                {navMenu.map((m) => { const Icon = ICONS[m.id]; return (
                  <li key={m.label}>
                    <button onClick={() => (m.children ? setAcc(acc === m.label ? null : m.label) : go(m.id))} aria-expanded={m.children ? acc === m.label : undefined}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left font-semibold ${active === m.id ? 'bg-electric text-white' : 'text-navy/85'}`}>
                      <Icon size={19} /><span className="flex-1">{m.label}</span>{m.children && <ChevronDown size={18} className={`transition ${acc === m.label ? 'rotate-180' : ''}`} />}
                    </button>
                    <AnimatePresence initial={false}>
                      {m.children && acc === m.label && (
                        <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                          {m.children.map((c) => <li key={c.label}><button onClick={() => go(c.id, c.filter)} className="w-full rounded-lg py-2.5 pl-12 pr-4 text-left text-sm text-navy/70 hover:text-electric">{c.label}</button></li>)}
                        </motion.ul>)}
                    </AnimatePresence>
                  </li>) })}
              </ul>
              <div className="grid gap-2 border-t border-navy/10 p-4">
                <Cta className="justify-center" />
                <a href={waLink()} className="btn-outline"><MessageCircle size={16} />Chat on WhatsApp</a>
              </div>
            </motion.aside>
          </>)}
      </AnimatePresence>
    </>
  )
}
