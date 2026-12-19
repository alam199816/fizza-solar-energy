import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, TOKEN_KEY } from '../services/api'
import Logo from '../components/Logo'

export default function Login() {
  const nav = useNavigate()
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try { const { data } = await api.post('/auth/login', f); localStorage.setItem(TOKEN_KEY, data.data.token); nav('/admin') }
    catch (ex) { setErr(ex.response?.data?.error || 'Cannot reach the server. Is the backend running?') }
    finally { setBusy(false) }
  }
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-[#071540] to-[#0f47ad] p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-6 flex justify-center"><Logo /></div>
        <h1 className="text-center font-display text-xl font-bold text-navy">Admin login</h1>
        <label className="mt-6 block text-sm font-semibold text-navy">Email<input type="email" required autoFocus className="field mt-1.5" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label className="mt-4 block text-sm font-semibold text-navy">Password<input type="password" required className="field mt-1.5" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        {err && <p role="alert" className="mt-4 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">{err}</p>}
        <button disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
    </div>
  )
}
