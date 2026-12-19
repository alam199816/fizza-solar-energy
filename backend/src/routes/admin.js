// Admin API: every route here needs a valid admin login (see requireAdmin).
import { Router } from 'express'
import fs from 'fs'
import path from 'path'
import { db, getSettings, SETTING_KEYS } from '../db.js'
import { requireAdmin, upload } from '../middleware.js'

const r = Router()
r.use(requireAdmin)

const toBool = (v) => (v === true || v === 1 || ['true', '1', 'on'].includes(v) ? 1 : 0)
const removeFile = (url) => { if (url?.startsWith('/uploads/')) fs.unlink(path.resolve('uploads', path.basename(url)), () => {}) }

// One helper creates list / add / edit / delete routes for a table.
// cols = columns the admin may set, required = must not be empty, bools = on/off columns,
// fileCol = column that stores the uploaded file URL.
function resource(route, table, { cols, required = [], bools = [], fileCol = null, order = 'id DESC' }) {
  const read = (body) => {
    const d = {}
    for (const c of cols) if (body[c] !== undefined) d[c] = bools.includes(c) ? toBool(body[c]) : String(body[c]).trim()
    return d
  }
  r.get(`/${route}`, (req, res) => res.json({ success: true, data: db.prepare(`SELECT * FROM ${table} ORDER BY ${order}`).all() }))
  r.post(`/${route}`, upload.single('file'), (req, res) => {
    const d = read(req.body)
    if (req.file && fileCol) d[fileCol] = `/uploads/${req.file.filename}`
    const missing = required.filter((k) => !d[k])
    if (missing.length) return res.status(400).json({ success: false, error: `Please fill: ${missing.join(', ')}` })
    const keys = Object.keys(d)
    const info = db.prepare(`INSERT INTO ${table} (${keys.join(',')}) VALUES (${keys.map((k) => '@' + k).join(',')})`).run(d)
    res.status(201).json({ success: true, data: { id: info.lastInsertRowid } })
  })
  r.put(`/${route}/:id`, upload.single('file'), (req, res) => {
    const old = db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(req.params.id)
    if (!old) return res.status(404).json({ success: false, error: 'Not found' })
    const d = read(req.body)
    if (req.file && fileCol) { d[fileCol] = `/uploads/${req.file.filename}`; removeFile(old[fileCol]) }
    const bl = required.filter((k) => k in d && !d[k])
    if (bl.length) return res.status(400).json({ success: false, error: `Please fill: ${bl.join(', ')}` })
    const keys = Object.keys(d)
    if (!keys.length) return res.status(400).json({ success: false, error: 'Nothing to update' })
    db.prepare(`UPDATE ${table} SET ${keys.map((k) => `${k} = @${k}`).join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = @id`).run({ ...d, id: req.params.id })
    res.json({ success: true })
  })
  r.delete(`/${route}/:id`, (req, res) => {
    const old = db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(req.params.id)
    if (old && fileCol) removeFile(old[fileCol])
    db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(req.params.id)
    res.json({ success: true })
  })
}

resource('products', 'products', { cols: ['name', 'brand', 'category', 'specs', 'description', 'featured', 'published'], required: ['name', 'category'], bools: ['featured', 'published'], fileCol: 'image_url' })
resource('offers', 'offers', { cols: ['title', 'description', 'start_date', 'end_date', 'terms', 'cta_text', 'cta_link', 'active', 'sort_order'], required: ['title'], bools: ['active'], fileCol: 'image_url', order: 'sort_order ASC, id DESC' })
resource('gallery', 'gallery', { cols: ['title', 'media_type', 'category', 'sort_order', 'published'], required: ['title'], bools: ['published'], fileCol: 'url', order: 'sort_order ASC, id DESC' })

// Enquiries and complaints: customers create them, the admin can only view / update status / add notes.
const STATUS = { enquiries: ['New', 'Contacted', 'Quote Sent', 'Closed'], complaints: ['New', 'Under Review', 'Referred to Company', 'Resolved', 'Closed'] }
for (const table of ['enquiries', 'complaints']) {
  r.get(`/${table}`, (req, res) => res.json({ success: true, data: db.prepare(`SELECT * FROM ${table} ORDER BY id DESC`).all() }))
  r.put(`/${table}/:id`, (req, res) => {
    const { status, notes } = req.body || {}
    if (status !== undefined && !STATUS[table].includes(status)) return res.status(400).json({ success: false, error: 'Invalid status' })
    const old = db.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(req.params.id)
    if (!old) return res.status(404).json({ success: false, error: 'Not found' })
    db.prepare(`UPDATE ${table} SET status = ?, notes = ? WHERE id = ?`).run(status ?? old.status, notes !== undefined ? String(notes).slice(0, 3000) : old.notes, req.params.id)
    res.json({ success: true })
  })
  r.delete(`/${table}/:id`, (req, res) => { db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(req.params.id); res.json({ success: true }) })
}
r.get('/status-options', (req, res) => res.json({ success: true, data: STATUS }))

// Download all enquiries as a CSV file (opens in Excel).
r.get('/export/enquiries', (req, res) => {
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const rows = db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all()
  const csv = ['ID,Date,Name,Mobile,Message,Source,Status,Notes', ...rows.map((e) => [e.id, e.created_at, e.name, e.mobile, e.message, e.source, e.status, e.notes].map(q).join(','))].join('\n')
  res.set({ 'Content-Type': 'text/csv', 'Content-Disposition': 'attachment; filename="enquiries.csv"' }).send(csv)
})

r.get('/settings', (req, res) => res.json({ success: true, data: getSettings() }))
r.put('/settings', (req, res) => {
  const up = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
  for (const k of SETTING_KEYS) {
    if (req.body[k] === undefined) continue
    let v = String(req.body[k]).trim().slice(0, 300)
    if (k === 'whatsapp') v = v.replace(/\D/g, '')                  // WhatsApp: digits only, with country code
    if (k === 'phone') v = v.replace(/[^\d+]/g, '')
    up.run(k, v)
  }
  res.json({ success: true, data: getSettings() })
})

r.get('/stats', (req, res) => {
  const n = (sql) => db.prepare(sql).get().c
  res.json({ success: true, data: {
    enquiries: n('SELECT COUNT(*) c FROM enquiries'), newEnquiries: n("SELECT COUNT(*) c FROM enquiries WHERE status = 'New'"),
    complaints: n('SELECT COUNT(*) c FROM complaints'), newComplaints: n("SELECT COUNT(*) c FROM complaints WHERE status = 'New'"),
    products: n('SELECT COUNT(*) c FROM products WHERE published = 1'),
    offers: n("SELECT COUNT(*) c FROM offers WHERE active = 1 AND (end_date = '' OR end_date >= date('now','localtime'))"),
    recentEnquiries: db.prepare('SELECT id, name, mobile, message, created_at FROM enquiries ORDER BY id DESC LIMIT 5').all()
  } })
})
export default r
