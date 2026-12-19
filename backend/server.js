import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import path from 'path'
import { initDb } from './src/db.js'
import authRoutes from './src/routes/auth.js'
import adminRoutes from './src/routes/admin.js'
import publicRoutes from './src/routes/public.js'

if (!process.env.JWT_SECRET) { console.error('JWT_SECRET is missing. Copy .env.example to .env first.'); process.exit(1) }
initDb()

const app = express()
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))   // lets the website show uploaded images
app.use(cors({ origin: (process.env.FRONTEND_URL || 'http://localhost:5173').split(',') }))
app.use(morgan('dev'))
app.use(express.json({ limit: '1mb' }))
app.use('/uploads', express.static(path.resolve('uploads')))

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api', publicRoutes)

app.use((req, res) => res.status(404).json({ success: false, error: 'Not found' }))
app.use((err, req, res, next) => {            // one place for all errors
  const status = err.status || (err.name === 'MulterError' ? 400 : 500)
  if (status === 500) console.error(err)
  res.status(status).json({ success: false, error: status === 500 ? 'Server error' : err.message })
})
const port = process.env.PORT || 5000
app.listen(port, () => console.log(`Fizza backend running on http://localhost:${port}`))
