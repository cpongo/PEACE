#!/usr/bin/env node
/**
 * Script de reset complet de la DB (DROP + recréer)
 * Usage: npm run db:reset
 * ⚠️ ATTENTION: Détruit toutes les données !
 */

import pg from 'pg'
import dotenv from 'dotenv'
import { execSync } from 'child_process'

dotenv.config()

const { Client } = pg

const client = new Client({
  host:     process.env.DB_HOST || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'chapelle_vainqueur',
  user:     process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
})

async function resetDb() {
  console.log('⚠️  RESET DE LA BASE DE DONNÉES - Toutes les données seront supprimées !')
  console.log('🔄 Connexion...')
  await client.connect()

  try {
    await client.query('BEGIN')

    // Supprimer toutes les tables dans le bon ordre
    const tables = [
      'migrations', 'activity_logs', 'bible_results', 'comments',
      'donations', 'student_applications', 'academic_programs',
      'schools', 'bible_institute_students', 'bible_courses',
      'sermons', 'photos', 'news', 'events', 'members', 'roles', 'users'
    ]

    for (const table of tables) {
      await client.query(`DROP TABLE IF EXISTS ${table} CASCADE`)
      console.log(`🗑️  Table supprimée: ${table}`)
    }

    // Supprimer les fonctions
    await client.query(`DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE`)

    await client.query('COMMIT')
    console.log('\n✅ Toutes les tables supprimées')

    console.log('\n🔄 Relancement des migrations et du seed...')
  } catch (err) {
    await client.query('ROLLBACK')
    throw err
  } finally {
    await client.end()
  }

  // Relancer migrate + seed
  try {
    execSync('npx tsx migrations/run.ts', { stdio: 'inherit' })
    execSync('npx tsx migrations/seed.ts', { stdio: 'inherit' })
    console.log('\n✅ Reset complet terminé !')
  } catch (err) {
    console.error('Erreur lors des migrations post-reset:', err)
    process.exit(1)
  }
}

resetDb().catch(err => {
  console.error('❌ Erreur reset DB:', err)
  process.exit(1)
})
