// One reusable page to list, add, edit and delete items (used for Products, Offers and Gallery).
import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { api, assetUrl } from '../services/api'

const show = (v) => (typeof v === 'number' && (v === 0 || v === 1) ? (v ? 'Yes' : 'No') : v || '–')

export default function ResourcePage({ title, route, fields, columns, fileField, fileLabel, accept, typeField, hint }) {
  const [rows, setRows] = useState([])
  const [form, setForm] = useState(null)      // null = form closed
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const load = () => api.get(`/admin/${route}`).then((r) => setRows(r.data.data)).catch(() => setErr('Cannot load. Is the backend running?'))
  useEffect(() => { load() }, [route])

  const blank = Object.fromEntries(fields.map((f) => [f.name, f.type === 'checkbox' ? !!f.default : f.default ?? '']))
  const openForm = (row) => {
    setErr('')
    setForm(row ? { ...Object.fromEntries(fields.map((f) => [f.name, f.type === 'checkbox' ? !!row[f.name] : row[f.name] ?? ''])), id: row.id, current: row[fileField], file: null }
      : { ...blank, file: null })
  }
  const set = (name, value) => setForm((f) => ({ ...f, [name]: value }))
  const pickFile = (file) => setForm((f) => ({ ...f, file, ...(typeField && file ? { [typeField]: file.type.startsWith('video') ? 'video' : 'image' } : {}) }))

  const save = async (e) => {
    e.preventDefault(); setBusy(true); setErr('')
    const fd = new FormData()
    fields.forEach((f) => fd.append(f.name, form[f.name]))
    if (typeField && form[typeField]) fd.append(typeField, form[typeField])
    if (form.file) fd.append('file', form.file)
    try {
      if (form.id) await api.put(`/admin/${route}/${form.id}`, fd); else await api.post(`/admin/${route}`, fd)
      setForm(null); load()
    } catch (ex) { setErr(ex.response?.data?.error || 'Could not save. Is the backend running?') }
    finally { setBusy(false) }
  }
  const remove = async (row) => { if (window.confirm('Delete this item? This cannot be undone.')) { await api.delete(`/admin/${route}/${row.id}`); load() } }
  const labelOf = (f, v) => f.type === 'select' ? (f.options.find(([k]) => k === v)?.[1] ?? v) : v

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="font-display text-2xl font-bold text-navy">{title}</h1>{hint && <p className="mt-1 max-w-2xl text-sm text-slate-500">{hint}</p>}</div>
        <button onClick={() => openForm(null)} className="btn-primary"><Plus size={16} />Add new</button>
      </div>
      {err && !form && <p className="mt-4 rounded-xl bg-red-100 p-3 text-red-700">{err}</p>}
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-3">Image</th>{columns.map((c) => <th key={c} className="p-3 capitalize">{c.replace('_', ' ')}</th>)}<th className="p-3" /></tr></thead>
          <tbody className="divide-y">
            {!rows.length && <tr><td colSpan={columns.length + 2} className="p-6 text-center text-slate-500">Nothing here yet. Click "Add new".</td></tr>}
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="p-3">{r[fileField] ? (r.media_type === 'video' ? <video src={assetUrl(r[fileField])} className="h-12 w-16 rounded object-cover" muted /> : <img src={assetUrl(r[fileField])} alt="" className="h-12 w-16 rounded object-cover" />) : <span className="grid h-12 w-16 place-items-center rounded bg-slate-100 text-xs text-slate-400">none</span>}</td>
                {columns.map((c) => <td key={c} className="p-3">{show(labelOf(fields.find((f) => f.name === c) || {}, r[c]))}</td>)}
                <td className="whitespace-nowrap p-3 text-right"><button onClick={() => openForm(r)} className="mr-1 rounded-lg p-2 text-electric hover:bg-slate-100" aria-label="Edit"><Pencil size={16} /></button><button onClick={() => remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 size={16} /></button></td>
              </tr>))}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/50 p-4">
          <form onSubmit={save} className="my-8 w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-bold text-navy">{form.id ? 'Edit' : 'Add'} {title.toLowerCase().replace(/s$/, '')}</h2><button type="button" onClick={() => setForm(null)} aria-label="Close"><X /></button></div>
            <div className="space-y-4">
              {fields.map((f) => f.type === 'checkbox' ? (
                <label key={f.name} className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" className="h-5 w-5 accent-electric" checked={form[f.name]} onChange={(e) => set(f.name, e.target.checked)} />{f.label}</label>
              ) : (
                <label key={f.name} className="block text-sm font-semibold">{f.label}{f.required && ' *'}
                  {f.type === 'textarea' ? <textarea rows={3} className="field mt-1.5" value={form[f.name]} onChange={(e) => set(f.name, e.target.value)} />
                    : f.type === 'select' ? <select className="field mt-1.5" value={form[f.name]} onChange={(e) => set(f.name, e.target.value)}>{f.options.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                    : <input type={f.type || 'text'} className="field mt-1.5" value={form[f.name]} onChange={(e) => set(f.name, e.target.value)} />}
                </label>))}
              <label className="block text-sm font-semibold">{fileLabel}
                {form.current && !form.file && <span className="mt-1 block text-xs font-normal text-slate-500">A file is already uploaded. Choose a new one only to replace it.</span>}
                <input type="file" accept={accept} className="mt-1.5 block w-full text-sm" onChange={(e) => pickFile(e.target.files[0] || null)} />
              </label>
            </div>
            {err && <p role="alert" className="mt-4 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">{err}</p>}
            <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setForm(null)} className="btn-outline">Cancel</button><button disabled={busy} className="btn-primary disabled:opacity-60">{busy ? 'Saving…' : 'Save'}</button></div>
          </form>
        </div>)}
    </div>
  )
}
