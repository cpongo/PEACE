#!/usr/bin/env node
/**
 * Script de migration PostgreSQL
 * Usage: npm run db:migrate
 */

import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)

const { Client } = pg

const client = new Client({
  host:     process.env.DB_HOST || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'chapelle_vainqueur',
  user:     process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
})

async function runMigrations() {
  console.log('🔄 Connexion à PostgreSQL...')
  await client.connect()
  console.log('✅ Connecté')

  try {
    // Créer table de suivi des migrations si elle n'existe pas
    await client.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id         SERIAL PRIMARY KEY,
        filename   VARCHAR(255) UNIQUE NOT NULL,
        applied_at TIMESTAMP DEFAULT NOW()
      )
    `)

    const migrationFiles = [
      '001_initial_schema.sql',
    ]

    for (const file of migrationFiles) {
      const alreadyApplied = await client.query(
        'SELECT id FROM migrations WHERE filename = $1',
        [file]
      )

      if (alreadyApplied.rows.length > 0) {
        console.log(`⏭️  Migration déjà appliquée: ${file}`)
        continue
      }

      console.log(`🔄 Application de la migration: ${file}`)
      const sql = readFileSync(join(__dirname, file), 'utf-8')

      await client.query('BEGIN')
      try {
        await client.query(sql)
        await client.query('INSERT INTO migrations (filename) VALUES ($1)', [file])
        await client.query('COMMIT')
        console.log(`✅ Migration appliquée: ${file}`)
      } catch (err) {
        await client.query('ROLLBACK')
        throw err
      }
    }

    console.log('\n✅ Toutes les migrations ont été appliquées avec succès !')
  } catch (err) {
    console.error('\n❌ Erreur lors des migrations:', err)
    process.exit(1)
  } finally {
    await client.end()
  }
}

runMigrations()
