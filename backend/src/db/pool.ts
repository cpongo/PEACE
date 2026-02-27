import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'chapelle_vainqueur',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

// Test de connexion au démarrage
pool.on('connect', () => {
  console.log('✅ Connecté à PostgreSQL')
})

pool.on('error', (err) => {
  console.error('❌ Erreur pool PostgreSQL:', err)
})

export const query = async (text: string, params?: unknown[]) => {
  const start = Date.now()
  try {
    const res = await pool.query(text, params)
    const duration = Date.now() - start
    if (process.env.NODE_ENV === 'development') {
      console.log(`📊 Query (${duration}ms): ${text.substring(0, 80)}...`)
    }
    return res
  } catch (error) {
    console.error('❌ Erreur DB:', error)
    throw error
  }
}

export const getClient = () => pool.connect()

export default pool
