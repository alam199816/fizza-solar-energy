// Database: one SQLite file (backend/data/fizza.db). No database server to install.
import Database from 'better-sqlite3'
import bcrypt from 'bcryptjs'
import fs from 'fs'
import path from 'path'

fs.mkdirSync(path.resolve('data'), { recursive: true })
export const db = new Database(path.resolve('data', 'fizza.db'))
db.pragma('journal_mode = WAL')

// Default business settings. The admin can change all of these from the Settings page.
const DEFAULT_SETTINGS = {
  phone: '+919793428048',
  whatsapp: '918933841155',
  address: 'Madhuban Road, Karimuddinpur Baghahi, Ghosi, Mau, Uttar Pradesh, India',
  hours: '',
  announcement: 'Power Your Home with Reliable Energy!',
  facebook: '', instagram: '', youtube: '', google_business: ''
}
export const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS)

export function initDb() {
  db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT);
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, brand TEXT DEFAULT '', category TEXT NOT NULL,
    specs TEXT DEFAULT '', description TEXT DEFAULT '', image_url TEXT DEFAULT '',
    featured INTEGER DEFAULT 0, published INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, description TEXT DEFAULT '', image_url TEXT DEFAULT '',
    start_date TEXT DEFAULT '', end_date TEXT DEFAULT '', terms TEXT DEFAULT '', cta_text TEXT DEFAULT '', cta_link TEXT DEFAULT '',
    active INTEGER DEFAULT 1, sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, media_type TEXT DEFAULT 'image', url TEXT DEFAULT '',
    category TEXT DEFAULT 'Showroom', sort_order INTEGER DEFAULT 0, published INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, mobile TEXT NOT NULL, message TEXT NOT NULL,
    source TEXT DEFAULT '', status TEXT DEFAULT 'New', notes TEXT DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS complaints (
    id INTEGER PRIMARY KEY AUTOINCREMENT, ref TEXT UNIQUE NOT NULL, name TEXT NOT NULL, mobile TEXT NOT NULL,
    category TEXT DEFAULT '', brand TEXT DEFAULT '', model TEXT DEFAULT '', purchase_date TEXT DEFAULT '',
    description TEXT NOT NULL, status TEXT DEFAULT 'New', notes TEXT DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
  `)
  // Fill in any missing settings (never overwrites what the admin saved).
  const ins = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)')
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) ins.run(k, v)

  // Create the first admin from .env when there are no admins yet.
  if (!db.prepare('SELECT COUNT(*) c FROM admins').get().c) {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env
    if (ADMIN_EMAIL && ADMIN_PASSWORD) {
      db.prepare('INSERT INTO admins (email, password_hash) VALUES (?, ?)').run(ADMIN_EMAIL.toLowerCase(), bcrypt.hashSync(ADMIN_PASSWORD, 12))
      console.log(`First admin created: ${ADMIN_EMAIL}`)
    } else console.warn('No admin exists. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env and restart.')
  }
}
export const getSettings = () => Object.fromEntries(db.prepare('SELECT key, value FROM settings').all().map((r) => [r.key, r.value]))
