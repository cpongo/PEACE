#!/usr/bin/env node
/**
 * Script de seed PostgreSQL
 * Usage: npm run db:seed
 */

import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import pg from 'pg'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'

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

async function runSeed() {
  console.log('🌱 Connexion à PostgreSQL pour le seed...')
  await client.connect()
  console.log('✅ Connecté')

  try {
    // Générer les hash bcrypt corrects pour les mots de passe
    const adminPassword   = process.env.ADMIN_PASSWORD || 'Admin@2024'
    const pasteurPassword = 'Pasteur@2024'

    const adminHash   = await bcrypt.hash(adminPassword, 12)
    const pasteurHash = await bcrypt.hash(pasteurPassword, 12)

    console.log('🔐 Hash des mots de passe générés')

    await client.query('BEGIN')

    // Rôles
    await client.query(`
      INSERT INTO roles (name, description, permissions) VALUES
        ('super_admin',    'Super Administrateur - Accès total',            'all'),
        ('pasteur',        'Pasteur - Accès spirituel et direction',         'news,events,sermons,members,bible_institute'),
        ('equipe_media',   'Équipe Média - Gestion contenus',               'news,photos,sermons,events'),
        ('moderateur',     'Modérateur - Modération commentaires',           'comments'),
        ('resp_education', 'Responsable Éducation',                          'schools,applications'),
        ('resp_institut',  'Responsable Institut Biblique',                  'bible_institute'),
        ('secretariat',    'Secrétariat',                                   'members,applications'),
        ('membre',         'Membre',                                         'read_only'),
        ('etudiant',       'Étudiant Institut Biblique',                    'bible_courses')
      ON CONFLICT (name) DO NOTHING
    `)

    // Utilisateurs admin
    await client.query(
      `INSERT INTO users (email, password_hash, name, role) VALUES
        ($1, $2, 'Super Admin',       'super_admin'),
        ($3, $4, 'Pasteur Principal', 'pasteur')
       ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
      [
        process.env.ADMIN_EMAIL || 'admin@chapellevainqueur.org', adminHash,
        'pasteur@chapellevainqueur.org', pasteurHash
      ]
    )
    console.log('👤 Utilisateurs admin créés')

    // Événements
    await client.query(`
      INSERT INTO events (title, description, event_type, category, start_time, end_time, day_of_week, languages, is_recurring) VALUES
        ('1er Culte du Dimanche',       'Premier culte dominical',           'culte',  'premier_culte',   '06:30', '08:00', 'Dimanche',     'Anglais & Français', TRUE),
        ('2e Culte du Dimanche',        'Deuxième culte dominical',          'culte',  'deuxieme_culte',  '08:30', '10:00', 'Dimanche',     'Anglais & Lingala',  TRUE),
        ('3e Culte du Dimanche',        'Troisième culte dominical',         'culte',  'troisieme_culte', '10:30', '12:30', 'Dimanche',     'Anglais & Lingala',  TRUE),
        ('Heure d''Alliance de Prière', 'Prière matinale quotidienne',      'priere', 'heure_alliance',  '06:00', '07:00', 'Lundi-Samedi', 'Français & Lingala', TRUE),
        ('Culte de Mi-Semaine',         'Culte du mercredi soir',           'culte',  'mi_semaine',      '17:00', '19:00', 'Mercredi',     'Français & Lingala', TRUE)
      ON CONFLICT DO NOTHING
    `)
    console.log('📅 Événements créés')

    // Actualités
    await client.query(`
      INSERT INTO news (title, content, excerpt, category, is_published, published_at) VALUES
        (
          'Bienvenue sur notre plateforme digitale !',
          'La Chapelle de Vainqueur Internationale Limete est fière de lancer sa plateforme digitale officielle. Retrouvez ici toutes les informations sur nos activités, nos enseignements, nos écoles et notre Institut Biblique Parole de Foi. Cette plateforme est dédiée à l''extension du Mandat confié au Pasteur David Oyedepo : libérer les hommes de toutes formes d''oppression du diable à travers la prédication de la Parole de Foi.',
          'La Chapelle de Vainqueur Internationale Limete lance sa plateforme digitale officielle.',
          'annonce', TRUE, NOW()
        ),
        (
          'Conférence Annuelle de Foi 2024',
          'Nous avons le plaisir de vous annoncer la Conférence Annuelle de Foi 2024. Un événement exceptionnel de trois jours rempli d''enseignements puissants, de louange et d''adoration.',
          'Rejoignez-nous pour la Conférence Annuelle de Foi 2024.',
          'evenement', TRUE, NOW()
        ),
        (
          'Ouverture des inscriptions - Institut Biblique Parole de Foi',
          'L''Institut Biblique Parole de Foi ouvre ses inscriptions pour la nouvelle année académique. Les cours couvrent les 12 piliers doctrinaux de l''église.',
          'Inscrivez-vous à l''Institut Biblique Parole de Foi.',
          'education', TRUE, NOW()
        )
    `)
    console.log('📰 Actualités créées')

    // Cours Institut Biblique (12 Piliers)
    await client.query(`
      INSERT INTO bible_courses (title, description, instructor, duration, pillar, level) VALUES
        ('La Foi - Fondement de la vie chrétienne',       'Étude approfondie de la foi biblique',        'Pasteur Principal', '4 semaines', 'La Foi',                    'debutant'),
        ('La Parole de Dieu - Puissance et Autorité',     'La puissance de la Parole dans notre vie',    'Pasteur Principal', '4 semaines', 'La Parole',                 'debutant'),
        ('Le Surnaturel - Opérer dans les miracles',      'Comprendre et opérer dans le surnaturel',     'Pasteur Principal', '3 semaines', 'Le Surnaturel',             'intermediaire'),
        ('La Prière - Communion avec Dieu',               'Les principes de la prière efficace',          'Pasteur Principal', '4 semaines', 'La Prière',                 'debutant'),
        ('La Prospérité - Bénédiction divine',            'Les lois de la prospérité biblique',          'Pasteur Principal', '4 semaines', 'La Prospérité',             'intermediaire'),
        ('La Sagesse - Intelligence divine',              'Marcher dans la sagesse de Dieu',             'Pasteur Principal', '3 semaines', 'La Sagesse',                'avance'),
        ('Le Succès - Triompher dans la vie',             'Les clés du succès biblique',                 'Pasteur Principal', '3 semaines', 'Le Succès',                 'intermediaire'),
        ('La Vision - Voir avec les yeux de Dieu',        'Recevoir et accomplir la vision divine',      'Pasteur Principal', '3 semaines', 'La Vision',                 'avance'),
        ('La Consécration - Vie dédiée à Dieu',           'Vivre une vie de consécration totale',        'Pasteur Principal', '3 semaines', 'La Consécration',           'intermediaire'),
        ('L''Amour - Agapé divine',                       'L''amour comme fondement du ministère',       'Pasteur Principal', '3 semaines', 'L''Amour',                  'debutant'),
        ('La Fidélité - Intégrité chrétienne',            'Être fidèle dans toutes les dimensions',      'Pasteur Principal', '3 semaines', 'La Fidélité',              'intermediaire'),
        ('Croissance de l''Église - Bâtir le Royaume',   'Principes de croissance de l''Église',        'Pasteur Principal', '4 semaines', 'La Croissance de l''Église','avance')
    `)
    console.log('📖 Cours Institut Biblique créés (12 piliers)')

    // Écoles
    await client.query(`
      INSERT INTO schools (name, description, level, address, director_name) VALUES
        ('École Primaire Parole de Foi', 'Excellence académique et formation chrétienne',         'Primaire',  'Limete, Kinshasa, RDC', 'Directeur Général'),
        ('Collège Parole de Foi',        'Formation secondaire avec valeurs chrétiennes',         'Secondaire','Limete, Kinshasa, RDC', 'Directeur Général'),
        ('Lycée Parole de Foi',          'Enseignement supérieur basé sur des valeurs bibliques', 'Lycée',     'Limete, Kinshasa, RDC', 'Directeur Général')
    `)
    console.log('🏫 Écoles créées')

    // Sermons
    await client.query(`
      INSERT INTO sermons (title, description, preacher, sermon_date, category, is_published) VALUES
        ('Le Mandat - Vision globale',       'Message fondateur sur le mandat confié',     'Pasteur Principal', '2024-01-07', 'vision',       TRUE),
        ('La Puissance de la Foi',           'Comment opérer dans la foi absolue',          'Pasteur Principal', '2024-01-14', 'enseignement', TRUE),
        ('Prospérité divine et travail',     'Les clés de la prospérité selon la Parole',  'Pasteur Principal', '2024-01-21', 'enseignement', TRUE),
        ('Libération totale en Christ',      'La délivrance complète en Jésus-Christ',     'Pasteur Principal', '2024-01-28', 'delivrance',   TRUE),
        ('Leadership chrétien',              'Former des leaders pour le Royaume',          'Pasteur Principal', '2024-02-04', 'formation',    TRUE),
        ('La Prière qui change tout',        'Principes de la prière victorieuse',          'Pasteur Principal', '2024-02-11', 'enseignement', TRUE),
        ('Guérison divine - Notre héritage', 'La guérison promise dans la Parole',          'Pasteur Principal', '2024-02-18', 'guerison',     TRUE),
        ('Domination et mandat culturel',    'Notre autorité en Christ',                    'Pasteur Principal', '2024-02-25', 'vision',       TRUE)
    `)
    console.log('🎙️  Sermons créés')

    await client.query('COMMIT')

    console.log('\n✅ Seed terminé avec succès !')
    console.log('\n📋 Identifiants de connexion:')
    console.log(`   Admin:   ${process.env.ADMIN_EMAIL || 'admin@chapellevainqueur.org'} / ${adminPassword}`)
    console.log(`   Pasteur: pasteur@chapellevainqueur.org / ${pasteurPassword}`)
    console.log('\n⚠️  Changez ces mots de passe en production !\n')

  } catch (err) {
    await client.query('ROLLBACK')
    console.error('\n❌ Erreur lors du seed:', err)
    process.exit(1)
  } finally {
    await client.end()
  }
}

runSeed()
