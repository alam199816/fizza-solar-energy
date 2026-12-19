import jwt from 'jsonwebtoken'
import multer from 'multer'
import crypto from 'crypto'
import path from 'path'

// Blocks any request that does not carry a valid admin login token.
export function requireAdmin(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '')
  try { req.admin = jwt.verify(token, process.env.JWT_SECRET); next() }
  catch { res.status(401).json({ success: false, error: 'Please log in again.' }) }
}

// File uploads: only images/videos, saved in backend/uploads with a random name.
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm']
export const upload = multer({
  storage: multer.diskStorage({
    destination: path.resolve('uploads'),
    filename: (req, file, cb) => cb(null, crypto.randomBytes(12).toString('hex') + path.extname(file.originalname).toLowerCase())
  }),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) => ALLOWED.includes(file.mimetype) ? cb(null, true) : cb(Object.assign(new Error('Only JPG, PNG, WEBP, GIF, MP4 or WEBM files are allowed.'), { status: 400 }))
})
