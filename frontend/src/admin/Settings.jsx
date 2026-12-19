// Business details shown on the website (top bar, contact section, WhatsApp buttons).
import { useEffect, useState } from 'react'
import { api } from '../services/api'

const FIELDS = [['phone', 'Main contact number (with +91)', '+919793428048'], ['whatsapp', 'WhatsApp number (digits only, with 91)', '918933841155'], ['address', 'Showroom address', ''],
  ['hours', 'Opening hours (e.g. Mon–Sat, 9 AM – 8 PM)', ''], ['announcement', 'Top bar announcement', ''], ['facebook', 'Facebook page link', ''],
  ['instagram', 'Instagram link', ''], ['youtube', 'YouTube link', ''], ['google_business', 'Google Business Profile link', '']]

export default function Settings() {
  const [f, setF] = useState(null)
  const [msg, setMsg] = useState('')
  const [pw, setPw] = useState({ current: '', next: '' })
  const [pwMsg, setPwMsg] = useState('')
  useEffect(() => { api.get('/admin/settings').then((r) => setF(r.data.data)) }, [])
  const save = async (e) => {
    e.preventDefault(); setMsg('')
    try { await api.put('/admin/settings', f); setMsg('Saved. The website will show the new details when it is refreshed.') } catch { setMsg('Could not save.') }
  }
  const changePw = async (e) => {
    e.preventDefault(); setPwMsg('')
    try { await api.post('/auth/change-password', pw); setPwMsg('Password changed.'); setPw({ current: '', next: '' }) } catch (ex) { setPwMsg(ex.response?.data?.error || 'Could not change password.') }
  }
  if (!f) return <p>Loading…</p>
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl font-bold text-navy">Settings</h1>
      <form onSubmit={save} className="mt-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        {FIELDS.map(([k, label]) => <label key={k} className="block text-sm font-semibold">{label}<input className="field mt-1.5" value={f[k] || ''} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>)}
        <div className="flex items-center gap-3"><button className="btn-primary">Save settings</button>{msg && <span className="text-sm text-green-700">{msg}</span>}</div>
      </form>
      <form onSubmit={changePw} className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-navy">Change admin password</h2>
        <input type="password" required placeholder="Current password" className="field" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} />
        <input type="password" required minLength={8} placeholder="New password (at least 8 characters)" className="field" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />
        <div className="flex items-center gap-3"><button className="btn-outline">Change password</button>{pwMsg && <span className="text-sm text-slate-600">{pwMsg}</span>}</div>
      </form>
    </div>
  )
}
