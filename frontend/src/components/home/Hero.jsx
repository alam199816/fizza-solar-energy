import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown, MessageCircle, Calculator, Zap, ShieldCheck, Headphones, House } from 'lucide-react'
import { LogoMark } from '../Logo'
import { scrollToId, waLink } from '../../utils/whatsapp'
// The two-slide version is saved in HeroSlider.jsx (paused for now).
const Scene = lazy(() => import('./HeroScene3D'))

function canRun3D() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if ((navigator.hardwareConcurrency || 4) <= 2) return false
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}
const Placeholder = () => <div className="grid h-full place-items-center"><div className="animate-pulse rounded-full bg-electric/20 p-10"><LogoMark size={120} /></div></div>
const features = [
  [ShieldCheck, 'text-[#4aa3ff]', 'Reliable', 'Performance'], [Zap, 'text-solar', 'Energy', 'Independence'],
  [Headphones, 'text-[#4aa3ff]', 'Expert', 'Support'], [House, 'text-[#4aa3ff]', 'Local', 'Showroom']
]


// Background. If you add a photo at frontend/public/hero/hero-bg.jpg it is used automatically;
// otherwise a CSS version (dusk sky, sun glow, blurred trees, glossy floor) is drawn.
const BG = '/hero-bg.png' //'/hero/hero-bg.png'
const Blob = ({ className, color }) => <div className={`absolute rounded-full ${className}`} style={{ background: color }} />
function HeroBackdrop() {
  const [img, setImg] = useState(false)
  useEffect(() => { const i = new Image(); i.onload = () => setImg(true); i.src = BG }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#071540 0%,#0a2a78 36%,#0f47ad 64%,#0a2a70 100%)' }} />
      {img ? (
        <>
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${BG})` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071540]/85 via-[#071540]/35 to-transparent" />
        </>
      ) : (
        <>
          {/* sun glow, top right */}
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 93% 20%, rgba(255,214,120,.95) 0, rgba(255,190,70,.45) 3%, rgba(255,170,60,.18) 12%, transparent 30%)' }} />
          <div className="absolute inset-x-0 top-0 h-1/2" style={{ background: 'radial-gradient(ellipse at 85% 25%, rgba(255,170,90,.25), transparent 55%)' }} />
          {/* blurred trees behind the scene */}
          <Blob className="right-[-4%] top-[22%] h-[38%] w-[22%] blur-3xl" color="#134e3f" />
          <Blob className="right-[22%] top-[26%] h-[30%] w-[16%] blur-3xl opacity-70" color="#0f3f55" />
          <Blob className="left-[-6%] top-[34%] h-[36%] w-[14%] blur-3xl opacity-80" color="#0b3a46" />
          <Blob className="right-[2%] top-[48%] h-[16%] w-[18%] blur-2xl" color="#1f7a4a" />
          {/* glossy floor with horizon and reflection */}
          <div className="absolute inset-x-0 bottom-0 h-[38%]" style={{ background: 'linear-gradient(180deg, rgba(12,48,120,0) 0%, rgba(24,92,205,.55) 28%, rgba(18,70,170,.85) 100%)' }} />
          <div className="absolute inset-x-0 bottom-[36%] h-px bg-gradient-to-r from-transparent via-[#7cc0ff]/50 to-transparent" />
          <div className="absolute bottom-[14%] right-0 h-px w-[70%] bg-gradient-to-l from-[#9ad0ff] to-transparent opacity-80 shadow-[0_0_20px_5px_rgba(22,119,255,.65)]" />
          <div className="absolute bottom-[6%] right-0 h-px w-[55%] bg-gradient-to-l from-[#9ad0ff] to-transparent opacity-50 shadow-[0_0_16px_4px_rgba(22,119,255,.5)]" />
          <div className="absolute bottom-[10%] right-[10%] h-24 w-[50%] rounded-full bg-electric/40 blur-3xl" />
          {/* foreground foliage, bottom left */}
          <Blob className="-bottom-10 -left-10 h-48 w-72 blur-xl" color="#2f8a3c" />
          <Blob className="-bottom-12 left-24 h-36 w-72 blur-xl" color="#1d3f4d" />
          <Blob className="-bottom-6 left-[30%] h-24 w-40 blur-lg" color="#3da24a" />
        </>
      )}
      {/* soft edge darkening */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(4,12,40,.55) 100%)' }} />
    </div>
  )
}

export default function Hero() {
  const [ok, setOk] = useState(false)
  const [visible, setVisible] = useState(true)
  const sec = useRef(null), box = useRef(null)
  useEffect(() => {
    setOk(canRun3D())
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 })
    box.current && io.observe(box.current)
    return () => io.disconnect()
  }, [])
  const down = () => { const s = sec.current; window.scrollTo({ top: s.offsetTop + s.offsetHeight - 90, behavior: 'smooth' }) }
  return (
    <section id="home" ref={sec} className="relative overflow-hidden bg-[#071540] text-white">
      <HeroBackdrop />

      <div className="relative mx-auto grid max-w-[1500px] items-center gap-4 px-5 pb-28 pt-8 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:pt-12">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#12326f]/70 px-5 py-2.5 text-[15px] backdrop-blur"><Zap size={18} className="text-solar" fill="#FFC928" />Smart Energy. Better Tomorrow.</span>
          <h1 className="mt-8 font-display text-[44px] font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-[76px]">
            Powering Your Home.<br /><span className="text-solar">Energizing Your Future.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Discover reliable inverter batteries, solar solutions and electrical products at <span className="text-[#6db4ff]">Fizza Battery and Solar Solutions.</span>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('products')} className="btn rounded-full bg-gradient-to-b from-[#ffd54a] to-solar px-7 py-4 text-base font-bold text-navy shadow-[0_8px_30px_-6px_rgba(255,201,40,.6)] hover:brightness-105">Explore Products <ArrowRight size={18} /></button>
            <a href={waLink()} className="btn rounded-full border border-white/40 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur hover:bg-white/15"><MessageCircle size={20} />Chat on WhatsApp</a>
            <button onClick={() => scrollToId('guide')} className="btn rounded-full border border-white/40 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur hover:bg-white/15"><Calculator size={19} />Get Free Recommendation</button>
          </div>
          <ul className="mt-9 grid max-w-2xl grid-cols-2 gap-y-4 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md sm:grid-cols-4 sm:gap-y-0">
            {features.map(([Icon, c, a, b], i) => (
              <li key={a} className={`flex items-center gap-3 px-3 ${i ? 'sm:border-l sm:border-white/15' : ''}`}>
                <Icon size={32} className={`shrink-0 ${c}`} /><span className="text-[13px] leading-tight text-white/90">{a}<br />{b}</span>
              </li>))}
          </ul>
        </motion.div>

        <motion.div ref={box} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }}
          className="relative h-[300px] sm:h-[500px] lg:-ml-8 lg:h-[660px]" aria-label="Interactive 3D scene: solar home with inverter and battery">
          <div className="pointer-events-none absolute inset-x-[10%] bottom-[8%] h-12 rounded-full bg-electric/50 blur-2xl" />
          {ok ? <Suspense fallback={<Placeholder />}><Scene active={visible} /></Suspense> : <Placeholder />}
        </motion.div>
      </div>

      <button onClick={down} aria-label="Scroll down" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 text-sm text-white/85 hover:text-white">
        <span className="grid h-10 w-10 animate-bounce place-items-center rounded-full border border-white/50"><ArrowDown size={16} /></span>Scroll Down
      </button>
    </section>
  )
}
