// Enquiries and complaints: read them, change the status, add private notes.
import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { api } from '../services/api'

export default function Inbox({ kind }) {
  const [rows, setRows] = useState([])
  const [statuses, setStatuses] = useState([])
  const [saved, setSaved] = useState(null)
  const [err, setErr] = useState('')
  const load = () => Promise.all([api.get(`/admin/${kind}`), api.get('/admin/status-options')])
    .then(([a, b]) => { setRows(a.data.data); setStatuses(b.data.data[kind]) }).catch(() => setErr('Cannot load. Is the backend running?'))
  useEffect(() => { load() }, [kind])
  const edit = (id, patch) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  const save = async (r) => { await api.put(`/admin/${kind}/${r.id}`, { status: r.status, notes: r.notes }); setSaved(r.id); setTimeout(() => setSaved(null), 1500) }
  const remove = async (r) => { if (window.confirm('Delete permanently?')) { await api.delete(`/admin/${kind}/${r.id}`); load() } }
  const exportCsv = async () => {
    const { data } = await api.get('/admin/export/enquiries', { responseType: 'blob' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = 'enquiries.csv'; a.click(); URL.revokeObjectURL(a.href)
  }
  const isC = kind === 'complaints'
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold capitalize text-navy">{kind}</h1>
        {!isC && <button onClick={exportCsv} className="btn-outline"><Download size={16} />Download CSV</button>}
      </div>
      {isC && <p className="mt-1 text-sm text-slate-500">Complaints are saved here when customers submit them. The public complaint form arrives in the next phase.</p>}
      {err && <p className="mt-4 rounded-xl bg-red-100 p-3 text-red-700">{err}</p>}
      <div className="mt-6 space-y-4">
        {!rows.length && !err && <p className="rounded-2xl bg-white p-6 text-slate-500">Nothing here yet.</p>}
        {rows.map((r) => (
          <div key={r.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><p className="font-semibold">{r.name} <a href={`tel:${r.mobile}`} className="font-normal text-electric">{r.mobile}</a></p><p className="text-xs text-slate-400">{r.created_at}{isC && ` · Ref ${r.ref}`}{r.source && ` · ${r.source}`}</p></div>
              <select value={r.status} onChange={(e) => edit(r.id, { status: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm">{statuses.map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-slate-700">{r.message || r.description}</p>
            {isC && <p className="mt-2 text-sm text-slate-500">{[r.category, r.brand, r.model, r.purchase_date && `Bought ${r.purchase_date}`].filter(Boolean).join(' · ')}</p>}
            <textarea placeholder="Private notes (only admins see this)" rows={2} value={r.notes} onChange={(e) => edit(r.id, { notes: e.target.value })} className="field mt-3" />
            <div className="mt-3 flex items-center gap-3"><button onClick={() => save(r)} className="btn-primary !py-2">Save</button>{saved === r.id && <span className="text-sm text-green-600">Saved</span>}<button onClick={() => remove(r)} className="ml-auto text-sm text-red-600 hover:underline">Delete</button></div>
          </div>))}
      </div>
    </div>
  )
}
