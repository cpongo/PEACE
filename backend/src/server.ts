import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import rateLimit from 'express-rate-limit'

import { publicApiRoutes } from './routes/api.js'
import { adminRoutes } from './routes/admin.js'
import { authRoutes } from './routes/auth.js'
import pool from './db/pool.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

const app  = express()
const PORT = process.env.PORT || 3001

// ============ MIDDLEWARES DE SÉCURITÉ ============
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false
}))

// CORS - Autoriser le frontend
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:5173')
  .split(',')
  .map(o => o.trim())

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
      callback(null, true)
    } else {
      callback(new Error(`CORS: origine non autorisée: ${origin}`))
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}))

// Logging HTTP
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))

// Parser JSON
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ============ RATE LIMITING ============
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500,
  message: { success: false, error: 'Trop de requêtes, veuillez réessayer plus tard' }
})
app.use(globalLimiter)

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, error: 'Trop de tentatives de connexion' }
})

// ============ FICHIERS STATIQUES ============
const publicDir = path.join(__dirname, '..', '..', 'public')
app.use('/static', express.static(publicDir))

// Upload directory (si uploads de fichiers)
const uploadsDir = path.resolve(process.env.UPLOAD_DIR || './uploads')
app.use('/uploads', express.static(uploadsDir))

// ============ ROUTES ============
// Authentification
app.use('/auth', authLimiter, authRoutes)

// API Publique
app.use('/api', publicApiRoutes)

// API Admin (protégée)
app.use('/admin/api', adminRoutes)

// Health check
app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    return res.json({
      success: true,
      status: 'OK',
      database: 'connected',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    })
  } catch (err) {
    return res.status(503).json({
      success: false,
      status: 'ERROR',
      database: 'disconnected',
      timestamp: new Date().toISOString()
    })
  }
})

// Route 404
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Route introuvable' })
})

// Gestionnaire d'erreurs global
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Erreur non gérée:', err)
  res.status(500).json({ success: false, error: 'Erreur serveur interne' })
})

// ============ DÉMARRAGE ============
const startServer = async () => {
  try {
    // Test de connexion DB
    await pool.query('SELECT NOW()')
    console.log('✅ PostgreSQL connecté')

    app.listen(PORT, () => {
      console.log('')
      console.log('🏛️  ================================================')
      console.log('🏛️  Chapelle de Vainqueur Internationale Limete')
      console.log('🏛️  Serveur API Backend')
      console.log('🏛️  ================================================')
      console.log(`🚀 Serveur démarré sur le port ${PORT}`)
      console.log(`📍 URL: http://localhost:${PORT}`)
      console.log(`🔒 Auth: http://localhost:${PORT}/auth/login`)
      console.log(`📡 API:  http://localhost:${PORT}/api`)
      console.log(`🔧 Admin: http://localhost:${PORT}/admin/api`)
      console.log(`❤️  Health: http://localhost:${PORT}/health`)
      console.log(`🌍 Mode: ${process.env.NODE_ENV || 'development'}`)
      console.log('🏛️  ================================================')
      console.log('')
    })
  } catch (err) {
    console.error('❌ Impossible de démarrer le serveur:', err)
    console.error('Vérifiez votre configuration PostgreSQL dans .env')
    process.exit(1)
  }
}

startServer()

export default app
