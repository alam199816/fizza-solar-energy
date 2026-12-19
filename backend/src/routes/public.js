// Public API: what the website visitors can read, and the enquiry/complaint forms they can send.
import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { db, getSettings } from '../db.js'

const r = Router()
const formLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 20, message: { success: false, error: 'Too many submissions. Please try later.' } })
const bad = (res, error) => res.status(400).json({ success: false, error })
const clean = (v, max = 1000) => String(v ?? '').trim().slice(0, max)

r.get('/site', (req, res) => res.json({ success: true, data: getSettings() }))

r.get('/products', (req, res) => {
  const rows = db.prepare('SELECT * FROM products WHERE published = 1 ORDER BY featured DESC, id DESC').all()
  res.json({ success: true, data: rows.map((p) => ({ ...p, specs: p.specs ? p.specs.split(',').map((s) => s.trim()).filter(Boolean) : [] })) })
})

// Only offers that are switched on AND inside their start/end dates are returned.
r.get('/offers', (req, res) => {
  const rows = db.prepare(`SELECT * FROM offers WHERE active = 1
    AND (start_date = '' OR start_date <= date('now','localtime'))
    AND (end_date = '' OR end_date >= date('now','localtime'))
    ORDER BY sort_order ASC, id DESC`).all()
  res.json({ success: true, data: rows })
})

r.get('/gallery', (req, res) => res.json({ success: true, data: db.prepare('SELECT * FROM gallery WHERE published = 1 ORDER BY sort_order ASC, id DESC').all() }))

r.post('/enquiries', formLimiter, (req, res) => {
  const name = clean(req.body.name, 100), mobile = clean(req.body.mobile, 20).replace(/[\s-]/g, ''), message = clean(req.body.message, 2000)
  if (name.length < 2) return bad(res, 'Please enter your name.')
  if (!/^\+?\d{10,13}$/.test(mobile)) return bad(res, 'Please enter a valid mobile number.')
  if (message.length < 3) return bad(res, 'Please write a short message.')
  const info = db.prepare('INSERT INTO enquiries (name, mobile, message, source) VALUES (?, ?, ?, ?)').run(name, mobile, message, clean(req.body.source, 50))
  res.status(201).json({ success: true, data: { id: info.lastInsertRowid } })
})

r.post('/complaints', formLimiter, (req, res) => {
  const b = req.body, name = clean(b.name, 100), mobile = clean(b.mobile, 20).replace(/[\s-]/g, ''), description = clean(b.description, 3000)
  if (name.length < 2) return bad(res, 'Please enter your name.')
  if (!/^\+?\d{10,13}$/.test(mobile)) return bad(res, 'Please enter a valid mobile number.')
  if (description.length < 5) return bad(res, 'Please describe the problem.')
  const ref = `FZ-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
  db.prepare('INSERT INTO complaints (ref, name, mobile, category, brand, model, purchase_date, description) VALUES (?,?,?,?,?,?,?,?)')
    .run(ref, name, mobile, clean(b.category, 60), clean(b.brand, 60), clean(b.model, 60), clean(b.purchase_date, 20), description)
  res.status(201).json({ success: true, data: { ref } })
})
export default r
