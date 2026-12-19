import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export default function Dashboard() {
  const [s, setS] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => { api.get('/admin/stats').then((r) => setS(r.data.data)).catch(() => setErr('Cannot load the numbers. Is the backend running?')) }, [])
  if (err) return <p className="rounded-xl bg-red-100 p-4 text-red-700">{err}</p>
  if (!s) return <p>Loading…</p>
  const cards = [['New enquiries', s.newEnquiries, '/admin/enquiries'], ['Total enquiries', s.enquiries, '/admin/enquiries'], ['New complaints', s.newComplaints, '/admin/complaints'],
    ['Total complaints', s.complaints, '/admin/complaints'], ['Published products', s.products, '/admin/products'], ['Active offers', s.offers, '/admin/offers']]
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([label, n, to]) => <Link key={label} to={to} className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 font-display text-4xl font-extrabold text-electric">{n}</p></Link>)}
      </div>
      <h2 className="mt-10 font-display text-lg font-bold text-navy">Latest enquiries</h2>
      <div className="mt-3 divide-y rounded-2xl bg-white shadow-sm">
        {!s.recentEnquiries.length && <p className="p-5 text-slate-500">No enquiries yet.</p>}
        {s.recentEnquiries.map((e) => <div key={e.id} className="p-4"><p className="font-semibold">{e.name} <a className="font-normal text-electric" href={`tel:${e.mobile}`}>{e.mobile}</a></p><p className="text-sm text-slate-600">{e.message}</p><p className="mt-1 text-xs text-slate-400">{e.created_at}</p></div>)}
      </div>
    </div>
  )
}
