import axios from 'axios'
// The backend address. Change VITE_API_URL in frontend/.env when you deploy.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
export const api = axios.create({ baseURL: API_URL })
// Uploaded images/videos live on the backend, so turn "/uploads/x.jpg" into a full address.
export const assetUrl = (p) => (!p ? '' : /^https?:/.test(p) ? p : API_URL.replace(/\/api$/, '') + p)

export const TOKEN_KEY = 'fizza_admin_token'
api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem(TOKEN_KEY)
  if (t) cfg.headers.Authorization = `Bearer ${t}`
  return cfg
})
// If the admin login expires, send them back to the login page.
api.interceptors.response.use((r) => r, (err) => {
  const url = err.config?.url || ''
  if (err.response?.status === 401 && url.startsWith('/admin')) { localStorage.removeItem(TOKEN_KEY); window.location.href = '/admin/login' }
  return Promise.reject(err)
})
