import { Hono } from 'hono'

type Bindings = { DB: D1Database }

export const apiRoutes = new Hono<{ Bindings: Bindings }>()

// ============ EVENTS API ============
apiRoutes.get('/events', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      `SELECT * FROM events WHERE is_active = 1 ORDER BY day_of_week, start_time`
    ).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available', data: getMockEvents() })
  }
})

apiRoutes.get('/events/:id', async (c) => {
  const id = c.req.param('id')
  try {
    const result = await c.env.DB.prepare(`SELECT * FROM events WHERE id = ?`).bind(id).first()
    if (!result) return c.json({ success: false, error: 'Not found' }, 404)
    return c.json({ success: true, data: result })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available' })
  }
})

// ============ NEWS API ============
apiRoutes.get('/news', async (c) => {
  const page = parseInt(c.req.query('page') || '1')
  const limit = parseInt(c.req.query('limit') || '10')
  const offset = (page - 1) * limit
  const category = c.req.query('category') || ''
  try {
    let query = `SELECT n.*, u.name as author_name FROM news n LEFT JOIN users u ON n.author_id = u.id WHERE n.is_published = 1`
    if (category) query += ` AND n.category = '${category}'`
    query += ` ORDER BY n.published_at DESC LIMIT ${limit} OFFSET ${offset}`
    const { results } = await c.env.DB.prepare(query).all()
    const countResult = await c.env.DB.prepare(`SELECT COUNT(*) as total FROM news WHERE is_published = 1`).first() as any
    return c.json({ success: true, data: results, total: countResult?.total || 0, page, limit })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available', data: getMockNews() })
  }
})

apiRoutes.get('/news/:id', async (c) => {
  const id = c.req.param('id')
  try {
    await c.env.DB.prepare(`UPDATE news SET views = views + 1 WHERE id = ?`).bind(id).run()
    const result = await c.env.DB.prepare(
      `SELECT n.*, u.name as author_name FROM news n LEFT JOIN users u ON n.author_id = u.id WHERE n.id = ? AND n.is_published = 1`
    ).bind(id).first()
    if (!result) return c.json({ success: false, error: 'Not found' }, 404)
    return c.json({ success: true, data: result })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available' })
  }
})

apiRoutes.post('/news/:id/comments', async (c) => {
  const newsId = c.req.param('id')
  const body = await c.req.json() as any
  const { author_name, author_email, content } = body
  if (!author_name || !content) return c.json({ success: false, error: 'Missing fields' }, 400)
  try {
    const result = await c.env.DB.prepare(
      `INSERT INTO comments (content, author_name, author_email, news_id) VALUES (?, ?, ?, ?)`
    ).bind(content, author_name, author_email || null, newsId).run()
    return c.json({ success: true, message: 'Commentaire soumis, en attente de validation.' })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available' })
  }
})

apiRoutes.get('/news/:id/comments', async (c) => {
  const newsId = c.req.param('id')
  try {
    const { results } = await c.env.DB.prepare(
      `SELECT * FROM comments WHERE news_id = ? AND is_approved = 1 ORDER BY created_at DESC`
    ).bind(newsId).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, data: [] })
  }
})

// ============ PHOTOS API ============
apiRoutes.get('/photos', async (c) => {
  const category = c.req.query('category') || ''
  try {
    let query = `SELECT * FROM photos WHERE is_active = 1`
    if (category) query += ` AND category = '${category}'`
    query += ` ORDER BY created_at DESC LIMIT 50`
    const { results } = await c.env.DB.prepare(query).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available', data: getMockPhotos() })
  }
})

// ============ SERMONS API ============
apiRoutes.get('/sermons', async (c) => {
  const page = parseInt(c.req.query('page') || '1')
  const limit = parseInt(c.req.query('limit') || '12')
  const offset = (page - 1) * limit
  const category = c.req.query('category') || ''
  const search = c.req.query('search') || ''
  try {
    let query = `SELECT * FROM sermons WHERE is_published = 1`
    if (category) query += ` AND category = '${category}'`
    if (search) query += ` AND (title LIKE '%${search}%' OR description LIKE '%${search}%')`
    query += ` ORDER BY sermon_date DESC LIMIT ${limit} OFFSET ${offset}`
    const { results } = await c.env.DB.prepare(query).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available', data: getMockSermons() })
  }
})

// ============ SCHOOLS API ============
apiRoutes.get('/schools', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      `SELECT s.*, COUNT(p.id) as programs_count FROM schools s LEFT JOIN academic_programs p ON s.id = p.school_id WHERE s.is_active = 1 GROUP BY s.id`
    ).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available', data: getMockSchools() })
  }
})

apiRoutes.post('/schools/:id/apply', async (c) => {
  const schoolId = c.req.param('id')
  const body = await c.req.json() as any
  const { student_name, student_email, student_phone, program_id, parent_name, parent_phone, date_of_birth, address } = body
  if (!student_name || !student_email) return c.json({ success: false, error: 'Missing required fields' }, 400)
  try {
    await c.env.DB.prepare(
      `INSERT INTO student_applications (school_id, program_id, student_name, student_email, student_phone, parent_name, parent_phone, date_of_birth, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(schoolId, program_id || null, student_name, student_email, student_phone || null, parent_name || null, parent_phone || null, date_of_birth || null, address || null).run()
    return c.json({ success: true, message: 'Demande d\'inscription reçue. Nous vous contacterons prochainement.' })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available' })
  }
})

// ============ BIBLE INSTITUTE API ============
apiRoutes.get('/bible-courses', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`SELECT * FROM bible_courses WHERE is_active = 1 ORDER BY pillar`).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available', data: getMockBibleCourses() })
  }
})

apiRoutes.post('/bible-institute/enroll', async (c) => {
  const body = await c.req.json() as any
  const { name, email, phone, address } = body
  if (!name || !email) return c.json({ success: false, error: 'Missing required fields' }, 400)
  try {
    const studentNumber = 'IBPF-' + Date.now().toString().slice(-6)
    await c.env.DB.prepare(
      `INSERT INTO bible_institute_students (student_number, name, email, phone, address, enrollment_date) VALUES (?, ?, ?, ?, ?, date('now'))`
    ).bind(studentNumber, name, email, phone || null, address || null).run()
    return c.json({ success: true, message: 'Inscription à l\'Institut Biblique confirmée !', student_number: studentNumber })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available' })
  }
})

// ============ DONATIONS API ============
apiRoutes.post('/donations', async (c) => {
  const body = await c.req.json() as any
  const { donor_name, donor_email, amount, currency, payment_method, purpose } = body
  if (!amount) return c.json({ success: false, error: 'Amount required' }, 400)
  const transactionId = 'DON-' + Date.now()
  try {
    await c.env.DB.prepare(
      `INSERT INTO donations (donor_name, donor_email, amount, currency, payment_method, transaction_id, status, purpose) VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`
    ).bind(donor_name || 'Anonyme', donor_email || null, amount, currency || 'USD', payment_method || 'mobile_money', transactionId, purpose || 'general').run()
    return c.json({ success: true, transaction_id: transactionId, message: 'Don enregistré. Que Dieu vous bénisse !' })
  } catch (e) {
    return c.json({ success: false, error: 'DB not available' })
  }
})

// ============ STATS API ============
apiRoutes.get('/stats', async (c) => {
  try {
    const membersCount = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM members WHERE is_active = 1`).first() as any
    const newsCount = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM news WHERE is_published = 1`).first() as any
    const sermonsCount = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM sermons WHERE is_published = 1`).first() as any
    const studentsCount = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM bible_institute_students WHERE status = 'active'`).first() as any
    const pendingComments = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM comments WHERE is_approved = 0`).first() as any
    const pendingApplications = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM student_applications WHERE status = 'pending'`).first() as any
    const totalDonations = await c.env.DB.prepare(`SELECT SUM(amount) as total FROM donations WHERE status = 'completed'`).first() as any
    return c.json({
      success: true,
      data: {
        members: membersCount?.count || 0,
        news: newsCount?.count || 0,
        sermons: sermonsCount?.count || 0,
        bible_students: studentsCount?.count || 0,
        pending_comments: pendingComments?.count || 0,
        pending_applications: pendingApplications?.count || 0,
        total_donations: totalDonations?.total || 0
      }
    })
  } catch (e) {
    return c.json({
      success: true,
      data: { members: 342, news: 28, sermons: 156, bible_students: 87, pending_comments: 5, pending_applications: 12, total_donations: 4850 }
    })
  }
})

// ============ MOCK DATA ============
function getMockEvents() {
  return [
    { id: 1, title: '1er Culte du Dimanche', category: 'premier_culte', start_time: '06:30', end_time: '08:00', day_of_week: 'Dimanche', languages: 'Anglais & Français' },
    { id: 2, title: '2e Culte du Dimanche', category: 'deuxieme_culte', start_time: '08:30', end_time: '10:00', day_of_week: 'Dimanche', languages: 'Anglais & Lingala' },
    { id: 3, title: '3e Culte du Dimanche', category: 'troisieme_culte', start_time: '10:30', end_time: '12:30', day_of_week: 'Dimanche', languages: 'Anglais & Lingala' },
    { id: 4, title: "Heure d'Alliance de Prière", category: 'heure_alliance', start_time: '06:00', end_time: '07:00', day_of_week: 'Lundi-Samedi', languages: 'Français & Lingala' },
    { id: 5, title: 'Culte de Mi-Semaine', category: 'mi_semaine', start_time: '17:00', end_time: '19:00', day_of_week: 'Mercredi', languages: 'Français & Lingala' }
  ]
}

function getMockNews() {
  return [
    { id: 1, title: 'Bienvenue sur notre plateforme digitale !', excerpt: 'La Chapelle de Vainqueur Internationale Limete lance sa plateforme digitale officielle.', category: 'annonce', published_at: new Date().toISOString(), views: 0 },
    { id: 2, title: 'Conférence Annuelle de Foi 2024', excerpt: 'Rejoignez-nous pour 3 jours de puissance spirituelle.', category: 'evenement', published_at: new Date().toISOString(), views: 0 },
    { id: 3, title: 'Ouverture des inscriptions - Institut Biblique', excerpt: 'Inscrivez-vous à l\'Institut Biblique Parole de Foi.', category: 'education', published_at: new Date().toISOString(), views: 0 }
  ]
}

function getMockPhotos() {
  return [
    { id: 1, title: 'Culte du Dimanche', category: 'premier_culte', url: '/static/img/placeholder.jpg' },
    { id: 2, title: 'Louange et Adoration', category: 'deuxieme_culte', url: '/static/img/placeholder.jpg' }
  ]
}

function getMockSermons() {
  return [
    { id: 1, title: 'Le Mandat - Vision globale', preacher: 'Pasteur Principal', sermon_date: '2024-01-07', category: 'vision' },
    { id: 2, title: 'La Puissance de la Foi', preacher: 'Pasteur Principal', sermon_date: '2024-01-14', category: 'enseignement' },
    { id: 3, title: 'Prospérité divine et travail', preacher: 'Pasteur Principal', sermon_date: '2024-01-21', category: 'enseignement' }
  ]
}

function getMockSchools() {
  return [
    { id: 1, name: 'École Primaire Parole de Foi', level: 'Primaire', description: 'Excellence académique et formation chrétienne', programs_count: 4 },
    { id: 2, name: 'Collège Parole de Foi', level: 'Secondaire', description: 'Formation secondaire avec valeurs chrétiennes', programs_count: 3 },
    { id: 3, name: 'Lycée Parole de Foi', level: 'Lycée', description: 'Enseignement supérieur basé sur des valeurs bibliques', programs_count: 5 }
  ]
}

function getMockBibleCourses() {
  return [
    { id: 1, title: 'La Foi - Fondement', pillar: 'La Foi', level: 'debutant', duration: '4 semaines' },
    { id: 2, title: 'La Parole de Dieu', pillar: 'La Parole', level: 'debutant', duration: '4 semaines' },
    { id: 3, title: 'Le Surnaturel', pillar: 'Le Surnaturel', level: 'intermediaire', duration: '3 semaines' },
    { id: 4, title: 'La Prière efficace', pillar: 'La Prière', level: 'debutant', duration: '4 semaines' },
    { id: 5, title: 'La Prospérité divine', pillar: 'La Prospérité', level: 'intermediaire', duration: '4 semaines' },
    { id: 6, title: 'La Sagesse divine', pillar: 'La Sagesse', level: 'avance', duration: '3 semaines' },
    { id: 7, title: 'Le Succès biblique', pillar: 'Le Succès', level: 'intermediaire', duration: '3 semaines' },
    { id: 8, title: 'La Vision de Dieu', pillar: 'La Vision', level: 'avance', duration: '3 semaines' },
    { id: 9, title: 'La Consécration', pillar: 'La Consécration', level: 'intermediaire', duration: '3 semaines' },
    { id: 10, title: "L'Amour Agapé", pillar: "L'Amour", level: 'debutant', duration: '3 semaines' },
    { id: 11, title: 'La Fidélité', pillar: 'La Fidélité', level: 'intermediaire', duration: '3 semaines' },
    { id: 12, title: "Croissance de l'Église", pillar: "La Croissance de l'Église", level: 'avance', duration: '4 semaines' }
  ]
}
