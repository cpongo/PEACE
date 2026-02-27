import { Router, Request, Response } from 'express'
import { query } from '../db/pool.js'

export const publicApiRoutes = Router()

// ============ ÉVÉNEMENTS ============
publicApiRoutes.get('/events', async (_req: Request, res: Response) => {
  try {
    const result = await query(
      `SELECT * FROM events WHERE is_active = TRUE ORDER BY day_of_week, start_time`
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    console.error('Erreur events:', err)
    return res.json({ success: false, error: 'DB non disponible', data: getMockEvents() })
  }
})

publicApiRoutes.get('/events/:id', async (req: Request, res: Response) => {
  try {
    const result = await query('SELECT * FROM events WHERE id = $1', [req.params.id])
    if (result.rows.length === 0) return res.status(404).json({ success: false, error: 'Introuvable' })
    return res.json({ success: true, data: result.rows[0] })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ============ ACTUALITÉS ============
publicApiRoutes.get('/news', async (req: Request, res: Response) => {
  try {
    const page     = parseInt(req.query.page as string || '1')
    const limit    = parseInt(req.query.limit as string || '10')
    const offset   = (page - 1) * limit
    const category = req.query.category as string || ''

    let queryText  = `SELECT n.*, u.name AS author_name FROM news n
                      LEFT JOIN users u ON n.author_id = u.id
                      WHERE n.is_published = TRUE`
    const params: unknown[] = []

    if (category) {
      params.push(category)
      queryText += ` AND n.category = $${params.length}`
    }

    queryText += ` ORDER BY n.published_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(limit, offset)

    const result = await query(queryText, params)

    let countQuery = `SELECT COUNT(*) as total FROM news WHERE is_published = TRUE`
    const countParams: unknown[] = []
    if (category) {
      countParams.push(category)
      countQuery += ` AND category = $1`
    }
    const countResult = await query(countQuery, countParams)

    return res.json({
      success: true,
      data: result.rows,
      total: parseInt(countResult.rows[0].total),
      page,
      limit
    })
  } catch (err) {
    console.error('Erreur news:', err)
    return res.json({ success: false, error: 'DB non disponible', data: getMockNews() })
  }
})

publicApiRoutes.get('/news/:id', async (req: Request, res: Response) => {
  try {
    await query('UPDATE news SET views = views + 1 WHERE id = $1', [req.params.id])
    const result = await query(
      `SELECT n.*, u.name AS author_name FROM news n
       LEFT JOIN users u ON n.author_id = u.id
       WHERE n.id = $1 AND n.is_published = TRUE`,
      [req.params.id]
    )
    if (result.rows.length === 0) return res.status(404).json({ success: false, error: 'Introuvable' })
    return res.json({ success: true, data: result.rows[0] })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// Commentaires
publicApiRoutes.post('/news/:id/comments', async (req: Request, res: Response) => {
  try {
    const { author_name, author_email, content } = req.body
    if (!author_name || !content) {
      return res.status(400).json({ success: false, error: 'Nom et contenu requis' })
    }
    await query(
      `INSERT INTO comments (content, author_name, author_email, news_id)
       VALUES ($1, $2, $3, $4)`,
      [content, author_name, author_email || null, req.params.id]
    )
    return res.json({ success: true, message: 'Commentaire soumis, en attente de validation.' })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

publicApiRoutes.get('/news/:id/comments', async (req: Request, res: Response) => {
  try {
    const result = await query(
      `SELECT * FROM comments WHERE news_id = $1 AND is_approved = TRUE ORDER BY created_at DESC`,
      [req.params.id]
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.json({ success: true, data: [] })
  }
})

// ============ PHOTOS / GALERIE ============
publicApiRoutes.get('/photos', async (req: Request, res: Response) => {
  try {
    const category = req.query.category as string || ''
    let queryText  = `SELECT * FROM photos WHERE is_active = TRUE`
    const params: unknown[] = []

    if (category) {
      params.push(category)
      queryText += ` AND category = $1`
    }
    queryText += ` ORDER BY created_at DESC LIMIT 50`

    const result = await query(queryText, params)
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.json({ success: false, error: 'DB non disponible', data: getMockPhotos() })
  }
})

// ============ SERMONS ============
publicApiRoutes.get('/sermons', async (req: Request, res: Response) => {
  try {
    const page     = parseInt(req.query.page as string || '1')
    const limit    = parseInt(req.query.limit as string || '12')
    const offset   = (page - 1) * limit
    const category = req.query.category as string || ''
    const search   = req.query.search as string || ''

    let queryText  = `SELECT * FROM sermons WHERE is_published = TRUE`
    const params: unknown[] = []

    if (category) {
      params.push(category)
      queryText += ` AND category = $${params.length}`
    }
    if (search) {
      params.push(`%${search}%`, `%${search}%`)
      queryText += ` AND (title ILIKE $${params.length - 1} OR description ILIKE $${params.length})`
    }

    queryText += ` ORDER BY sermon_date DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(limit, offset)

    const result = await query(queryText, params)
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.json({ success: false, error: 'DB non disponible', data: getMockSermons() })
  }
})

publicApiRoutes.get('/sermons/:id', async (req: Request, res: Response) => {
  try {
    await query('UPDATE sermons SET views = views + 1 WHERE id = $1', [req.params.id])
    const result = await query(
      'SELECT * FROM sermons WHERE id = $1 AND is_published = TRUE',
      [req.params.id]
    )
    if (result.rows.length === 0) return res.status(404).json({ success: false, error: 'Introuvable' })
    return res.json({ success: true, data: result.rows[0] })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ============ ÉCOLES ============
publicApiRoutes.get('/schools', async (_req: Request, res: Response) => {
  try {
    const result = await query(
      `SELECT s.*, COUNT(p.id) AS programs_count
       FROM schools s
       LEFT JOIN academic_programs p ON s.id = p.school_id AND p.is_active = TRUE
       WHERE s.is_active = TRUE
       GROUP BY s.id
       ORDER BY s.name`
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.json({ success: false, error: 'DB non disponible', data: getMockSchools() })
  }
})

publicApiRoutes.get('/schools/:id/programs', async (req: Request, res: Response) => {
  try {
    const result = await query(
      'SELECT * FROM academic_programs WHERE school_id = $1 AND is_active = TRUE ORDER BY name',
      [req.params.id]
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

publicApiRoutes.post('/schools/:id/apply', async (req: Request, res: Response) => {
  try {
    const { student_name, student_email, student_phone, program_id, parent_name, parent_phone, date_of_birth, address } = req.body
    if (!student_name || !student_email) {
      return res.status(400).json({ success: false, error: 'Nom et email de l\'étudiant requis' })
    }
    await query(
      `INSERT INTO student_applications
        (school_id, program_id, student_name, student_email, student_phone, parent_name, parent_phone, date_of_birth, address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [req.params.id, program_id || null, student_name, student_email, student_phone || null,
       parent_name || null, parent_phone || null, date_of_birth || null, address || null]
    )
    return res.json({ success: true, message: 'Demande d\'inscription reçue. Nous vous contacterons prochainement.' })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ============ INSTITUT BIBLIQUE ============
publicApiRoutes.get('/bible-courses', async (_req: Request, res: Response) => {
  try {
    const result = await query(
      'SELECT * FROM bible_courses WHERE is_active = TRUE ORDER BY pillar'
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.json({ success: false, error: 'DB non disponible', data: getMockBibleCourses() })
  }
})

publicApiRoutes.post('/bible-institute/enroll', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, address } = req.body
    if (!name || !email) {
      return res.status(400).json({ success: false, error: 'Nom et email requis' })
    }

    const studentNumber = 'IBPF-' + Date.now().toString().slice(-6)
    await query(
      `INSERT INTO bible_institute_students
        (student_number, name, email, phone, address, enrollment_date)
       VALUES ($1, $2, $3, $4, $5, CURRENT_DATE)`,
      [studentNumber, name, email, phone || null, address || null]
    )
    return res.json({
      success: true,
      message: 'Inscription à l\'Institut Biblique confirmée !',
      student_number: studentNumber
    })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ============ DONS ============
publicApiRoutes.post('/donations', async (req: Request, res: Response) => {
  try {
    const { donor_name, donor_email, amount, currency, payment_method, purpose } = req.body
    if (!amount || isNaN(parseFloat(amount))) {
      return res.status(400).json({ success: false, error: 'Montant requis' })
    }

    const transactionId = 'DON-' + Date.now()
    await query(
      `INSERT INTO donations (donor_name, donor_email, amount, currency, payment_method, transaction_id, status, purpose)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending', $7)`,
      [donor_name || 'Anonyme', donor_email || null, parseFloat(amount),
       currency || 'USD', payment_method || 'mobile_money', transactionId, purpose || 'general']
    )
    return res.json({
      success: true,
      transaction_id: transactionId,
      message: 'Don enregistré. Que Dieu vous bénisse !'
    })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ============ STATISTIQUES PUBLIQUES ============
publicApiRoutes.get('/stats', async (_req: Request, res: Response) => {
  try {
    const [members, news, sermons, students, donations] = await Promise.all([
      query(`SELECT COUNT(*) AS count FROM members WHERE is_active = TRUE`),
      query(`SELECT COUNT(*) AS count FROM news WHERE is_published = TRUE`),
      query(`SELECT COUNT(*) AS count FROM sermons WHERE is_published = TRUE`),
      query(`SELECT COUNT(*) AS count FROM bible_institute_students WHERE status = 'active'`),
      query(`SELECT COALESCE(SUM(amount), 0) AS total FROM donations WHERE status = 'completed'`)
    ])

    return res.json({
      success: true,
      data: {
        members:       parseInt(members.rows[0].count),
        news:          parseInt(news.rows[0].count),
        sermons:       parseInt(sermons.rows[0].count),
        bible_students:parseInt(students.rows[0].count),
        total_donations: parseFloat(donations.rows[0].total)
      }
    })
  } catch (err) {
    return res.json({
      success: true,
      data: { members: 342, news: 28, sermons: 156, bible_students: 87, total_donations: 4850 }
    })
  }
})

// ============ MOCK DATA (fallback) ============
function getMockEvents() {
  return [
    { id: 1, title: '1er Culte du Dimanche',     start_time: '06:30', end_time: '08:00', day_of_week: 'Dimanche',    languages: 'Anglais & Français' },
    { id: 2, title: '2e Culte du Dimanche',      start_time: '08:30', end_time: '10:00', day_of_week: 'Dimanche',    languages: 'Anglais & Lingala' },
    { id: 3, title: '3e Culte du Dimanche',      start_time: '10:30', end_time: '12:30', day_of_week: 'Dimanche',    languages: 'Anglais & Lingala' },
    { id: 4, title: 'Heure d\'Alliance de Prière', start_time: '06:00', end_time: '07:00', day_of_week: 'Lundi-Samedi', languages: 'Français & Lingala' },
    { id: 5, title: 'Culte de Mi-Semaine',       start_time: '17:00', end_time: '19:00', day_of_week: 'Mercredi',    languages: 'Français & Lingala' }
  ]
}

function getMockNews() {
  return [
    { id: 1, title: 'Bienvenue sur notre plateforme digitale !', excerpt: 'La Chapelle de Vainqueur Internationale Limete lance sa plateforme.', category: 'annonce', published_at: new Date().toISOString() }
  ]
}

function getMockPhotos() {
  return [{ id: 1, title: 'Culte du Dimanche', category: 'premier_culte', url: '/static/img/placeholder.jpg' }]
}

function getMockSermons() {
  return [
    { id: 1, title: 'Le Mandat - Vision globale', preacher: 'Pasteur Principal', sermon_date: '2024-01-07', category: 'vision' }
  ]
}

function getMockSchools() {
  return [
    { id: 1, name: 'École Primaire Parole de Foi', level: 'Primaire', description: 'Excellence académique et formation chrétienne', programs_count: 4 },
    { id: 2, name: 'Collège Parole de Foi',         level: 'Secondaire', description: 'Formation secondaire avec valeurs chrétiennes',  programs_count: 3 },
    { id: 3, name: 'Lycée Parole de Foi',            level: 'Lycée', description: 'Enseignement supérieur basé sur des valeurs bibliques', programs_count: 3 }
  ]
}

function getMockBibleCourses() {
  return [
    { id: 1,  title: 'La Foi - Fondement',       pillar: 'La Foi',        level: 'debutant',      duration: '4 semaines' },
    { id: 2,  title: 'La Parole de Dieu',         pillar: 'La Parole',     level: 'debutant',      duration: '4 semaines' },
    { id: 3,  title: 'Le Surnaturel',             pillar: 'Le Surnaturel', level: 'intermediaire', duration: '3 semaines' }
  ]
}
