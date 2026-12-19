import { useEffect, useState } from 'react'
import Hero from '../components/home/Hero'
import Categories from '../components/home/Categories'
import WhyUs from '../components/home/WhyUs'
import FeaturedProducts from '../components/home/FeaturedProducts'
import Offers from '../components/home/Offers'
import Gallery from '../components/home/Gallery'
import Tools from '../components/home/Tools'
import Support from '../components/home/Support'
import Contact from '../components/home/Contact'
export default function Home() {
  const [filter, setFilter] = useState('all')
  useEffect(() => { const h = (e) => setFilter(e.detail); window.addEventListener('fizza:filter', h); return () => window.removeEventListener('fizza:filter', h) }, [])
  return (<><Hero /><Categories onPick={setFilter} /><WhyUs /><FeaturedProducts filter={filter} setFilter={setFilter} /><Offers /><Gallery /><Tools /><Support /><Contact /></>)
}
