import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { loadSiteSettings } from './services/siteSettings'
const AdminApp = lazy(() => import('./admin/AdminApp'))   // admin code is only downloaded when /admin is opened

export default function App() {
  const [, refresh] = useState(0)
  useEffect(() => { loadSiteSettings().then((ok) => ok && refresh((n) => n + 1)) }, [])
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={<p className="p-8">Loading admin…</p>}><AdminApp /></Suspense>} />
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
