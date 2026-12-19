import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import { db } from '../db.js'
import { requireAdmin } from '../middleware.js'

const r = Router()
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { success: false, error: 'Too many attempts. Try again in 15 minutes.' } })

r.post('/login', loginLimiter, (req, res) => {
  const { email = '', password = '' } = req.body || {}
  const admin = db.prepare('SELECT * FROM admins WHERE email = ?').get(String(email).toLowerCase().trim())
  if (!admin || !bcrypt.compareSync(String(password), admin.password_hash)) return res.status(401).json({ success: false, error: 'Wrong email or password.' })
  const token = jwt.sign({ id: admin.id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '8h' })
  res.json({ success: true, data: { token, email: admin.email } })
})
r.get('/me', requireAdmin, (req, res) => res.json({ success: true, data: { email: req.admin.email } }))
r.post('/change-password', requireAdmin, (req, res) => {
  const { current = '', next = '' } = req.body || {}
  const admin = db.prepare('SELECT * FROM admins WHERE id = ?').get(req.admin.id)
  if (!bcrypt.compareSync(String(current), admin.password_hash)) return res.status(400).json({ success: false, error: 'Current password is wrong.' })
  if (String(next).length < 8) return res.status(400).json({ success: false, error: 'New password must be at least 8 characters.' })
  db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(bcrypt.hashSync(String(next), 12), admin.id)
  res.json({ success: true })
})
export default r
