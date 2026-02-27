import { Router, Request, Response } from 'express'
import { query } from '../db/pool.js'
import { authMiddleware, requireRole, AuthRequest, logActivity } from '../middleware/auth.js'

export const adminRoutes = Router()

// Toutes les routes admin nécessitent une authentification
adminRoutes.use(authMiddleware)
adminRoutes.use(requireRole('super_admin', 'pasteur', 'equipe_media', 'moderateur', 'resp_education', 'resp_institut', 'secretariat'))

// ===== TABLEAU DE BORD - STATISTIQUES =====
adminRoutes.get('/stats', async (_req: Request, res: Response) => {
  try {
    const [members, news, pendingComments, pendingApps, students, donations] = await Promise.all([
      query(`SELECT COUNT(*) AS count FROM members WHERE is_active = TRUE`),
      query(`SELECT COUNT(*) AS count FROM news WHERE is_published = TRUE`),
      query(`SELECT COUNT(*) AS count FROM comments WHERE is_approved = FALSE AND is_spam = FALSE`),
      query(`SELECT COUNT(*) AS count FROM student_applications WHERE status = 'pending'`),
      query(`SELECT COUNT(*) AS count FROM bible_institute_students WHERE status = 'active'`),
      query(`SELECT COALESCE(SUM(amount), 0) AS total FROM donations WHERE status = 'completed'`)
    ])

    return res.json({
      success: true,
      data: {
        members:              parseInt(members.rows[0].count),
        news:                 parseInt(news.rows[0].count),
        pending_comments:     parseInt(pendingComments.rows[0].count),
        pending_applications: parseInt(pendingApps.rows[0].count),
        bible_students:       parseInt(students.rows[0].count),
        total_donations:      parseFloat(donations.rows[0].total)
      }
    })
  } catch (err) {
    console.error('Erreur stats admin:', err)
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ===== ACTUALITÉS =====
adminRoutes.get('/news', async (_req: Request, res: Response) => {
  try {
    const result = await query(
      `SELECT n.*, u.name AS author_name FROM news n
       LEFT JOIN users u ON n.author_id = u.id
       ORDER BY n.created_at DESC LIMIT 100`
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.post('/news', async (req: AuthRequest, res: Response) => {
  try {
    const { title, content, excerpt, category, image_url } = req.body
    if (!title || !content) return res.status(400).json({ success: false, error: 'Titre et contenu requis' })

    const result = await query(
      `INSERT INTO news (title, content, excerpt, category, image_url, author_id, is_published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, TRUE, NOW()) RETURNING id`,
      [title, content, excerpt || '', category || 'general', image_url || null, req.user!.id]
    )

    await logActivity(req.user!.id, 'CREATE_NEWS', 'news', result.rows[0].id, { title }, req.ip)
    return res.status(201).json({ success: true, id: result.rows[0].id })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/news/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { title, content, excerpt, category, is_published, image_url } = req.body
    await query(
      `UPDATE news SET title=$1, content=$2, excerpt=$3, category=$4, is_published=$5,
       image_url=$6, updated_at=NOW()
       WHERE id=$7`,
      [title, content, excerpt || '', category || 'general', is_published !== false, image_url || null, req.params.id]
    )
    await logActivity(req.user!.id, 'UPDATE_NEWS', 'news', parseInt(req.params.id), { title }, req.ip)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.delete('/news/:id', async (req: AuthRequest, res: Response) => {
  try {
    await query('DELETE FROM news WHERE id=$1', [req.params.id])
    await logActivity(req.user!.id, 'DELETE_NEWS', 'news', parseInt(req.params.id), {}, req.ip)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== COMMENTAIRES =====
adminRoutes.get('/comments', async (req: Request, res: Response) => {
  try {
    const status  = req.query.status as string || 'pending'
    const approved = status === 'approved'

    const result = await query(
      `SELECT c.*, n.title AS news_title FROM comments c
       LEFT JOIN news n ON c.news_id = n.id
       WHERE c.is_approved = $1 AND c.is_spam = FALSE
       ORDER BY c.created_at DESC`,
      [approved]
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/comments/:id/approve', async (req: AuthRequest, res: Response) => {
  try {
    await query('UPDATE comments SET is_approved=TRUE WHERE id=$1', [req.params.id])
    await logActivity(req.user!.id, 'APPROVE_COMMENT', 'comments', parseInt(req.params.id), {}, req.ip)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/comments/:id/spam', async (req: AuthRequest, res: Response) => {
  try {
    await query('UPDATE comments SET is_spam=TRUE WHERE id=$1', [req.params.id])
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.delete('/comments/:id', async (req: AuthRequest, res: Response) => {
  try {
    await query('DELETE FROM comments WHERE id=$1', [req.params.id])
    await logActivity(req.user!.id, 'DELETE_COMMENT', 'comments', parseInt(req.params.id), {}, req.ip)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== INSCRIPTIONS SCOLAIRES =====
adminRoutes.get('/applications', async (req: Request, res: Response) => {
  try {
    const status = req.query.status as string || ''
    let queryText = `SELECT a.*, s.name AS school_name, p.name AS program_name
                     FROM student_applications a
                     LEFT JOIN schools s ON a.school_id = s.id
                     LEFT JOIN academic_programs p ON a.program_id = p.id`
    const params: unknown[] = []

    if (status) {
      params.push(status)
      queryText += ` WHERE a.status = $1`
    }
    queryText += ` ORDER BY a.created_at DESC`

    const result = await query(queryText, params)
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/applications/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { status, notes } = req.body
    await query('UPDATE student_applications SET status=$1, notes=$2 WHERE id=$3', [status, notes || null, req.params.id])
    await logActivity(req.user!.id, 'UPDATE_APPLICATION', 'student_applications', parseInt(req.params.id), { status }, req.ip)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== INSTITUT BIBLIQUE - ÉTUDIANTS =====
adminRoutes.get('/bible-students', async (_req: Request, res: Response) => {
  try {
    const result = await query('SELECT * FROM bible_institute_students ORDER BY created_at DESC')
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/bible-students/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body
    await query('UPDATE bible_institute_students SET status=$1 WHERE id=$2', [status, req.params.id])
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== INSTITUT BIBLIQUE - COURS =====
adminRoutes.get('/bible-courses', async (_req: Request, res: Response) => {
  try {
    const result = await query('SELECT * FROM bible_courses ORDER BY pillar')
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.post('/bible-courses', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, instructor, duration, pillar, level } = req.body
    if (!title || !pillar) return res.status(400).json({ success: false, error: 'Titre et pilier requis' })

    const result = await query(
      `INSERT INTO bible_courses (title, description, instructor, duration, pillar, level)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [title, description || '', instructor || '', duration || '', pillar, level || 'debutant']
    )
    return res.status(201).json({ success: true, id: result.rows[0].id })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/bible-courses/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, instructor, duration, pillar, level, is_active } = req.body
    await query(
      `UPDATE bible_courses SET title=$1, description=$2, instructor=$3, duration=$4,
       pillar=$5, level=$6, is_active=$7 WHERE id=$8`,
      [title, description || '', instructor || '', duration || '', pillar, level || 'debutant', is_active !== false, req.params.id]
    )
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== DONS =====
adminRoutes.get('/donations', async (req: Request, res: Response) => {
  try {
    const status = req.query.status as string || ''
    let queryText = `SELECT * FROM donations`
    const params: unknown[] = []

    if (status) {
      params.push(status)
      queryText += ` WHERE status = $1`
    }
    queryText += ` ORDER BY created_at DESC LIMIT 200`

    const result = await query(queryText, params)
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/donations/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { status, notes } = req.body
    await query('UPDATE donations SET status=$1, notes=$2 WHERE id=$3', [status, notes || null, req.params.id])
    await logActivity(req.user!.id, 'UPDATE_DONATION', 'donations', parseInt(req.params.id), { status }, req.ip)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== ÉVÉNEMENTS =====
adminRoutes.get('/events', async (_req: Request, res: Response) => {
  try {
    const result = await query('SELECT * FROM events ORDER BY day_of_week, start_time')
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.post('/events', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, event_type, category, start_time, end_time, day_of_week, languages } = req.body
    if (!title || !start_time) return res.status(400).json({ success: false, error: 'Titre et heure requis' })

    const result = await query(
      `INSERT INTO events (title, description, event_type, category, start_time, end_time, day_of_week, languages, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
      [title, description || '', event_type || 'culte', category || 'general',
       start_time, end_time || '', day_of_week || '', languages || 'Français', req.user!.id]
    )
    await logActivity(req.user!.id, 'CREATE_EVENT', 'events', result.rows[0].id, { title }, req.ip)
    return res.status(201).json({ success: true, id: result.rows[0].id })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/events/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, event_type, category, start_time, end_time, day_of_week, languages, is_active } = req.body
    await query(
      `UPDATE events SET title=$1, description=$2, event_type=$3, category=$4,
       start_time=$5, end_time=$6, day_of_week=$7, languages=$8, is_active=$9 WHERE id=$10`,
      [title, description || '', event_type || 'culte', category || 'general',
       start_time, end_time || '', day_of_week || '', languages || 'Français', is_active !== false, req.params.id]
    )
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.delete('/events/:id', async (req: AuthRequest, res: Response) => {
  try {
    await query('UPDATE events SET is_active=FALSE WHERE id=$1', [req.params.id])
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== MEMBRES =====
adminRoutes.get('/members', async (req: Request, res: Response) => {
  try {
    const search = req.query.search as string || ''
    let queryText = `SELECT * FROM members WHERE is_active = TRUE`
    const params: unknown[] = []

    if (search) {
      params.push(`%${search}%`)
      queryText += ` AND (name ILIKE $1 OR email ILIKE $1 OR phone ILIKE $1)`
    }
    queryText += ` ORDER BY name`

    const result = await query(queryText, params)
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.post('/members', async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, phone, address, baptism_date, department, date_of_birth } = req.body
    if (!name) return res.status(400).json({ success: false, error: 'Nom requis' })

    const memberNumber = 'MBR-' + Date.now().toString().slice(-6)
    const result = await query(
      `INSERT INTO members (member_number, name, email, phone, address, baptism_date, department, date_of_birth, membership_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CURRENT_DATE) RETURNING id`,
      [memberNumber, name, email || null, phone || null, address || null, baptism_date || null, department || null, date_of_birth || null]
    )
    await logActivity(req.user!.id, 'CREATE_MEMBER', 'members', result.rows[0].id, { name }, req.ip)
    return res.status(201).json({ success: true, id: result.rows[0].id, member_number: memberNumber })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/members/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, phone, address, baptism_date, department, date_of_birth, is_active } = req.body
    await query(
      `UPDATE members SET name=$1, email=$2, phone=$3, address=$4, baptism_date=$5,
       department=$6, date_of_birth=$7, is_active=$8 WHERE id=$9`,
      [name, email || null, phone || null, address || null, baptism_date || null,
       department || null, date_of_birth || null, is_active !== false, req.params.id]
    )
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== SERMONS =====
adminRoutes.get('/sermons', async (_req: Request, res: Response) => {
  try {
    const result = await query('SELECT * FROM sermons ORDER BY sermon_date DESC LIMIT 100')
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.post('/sermons', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, preacher, video_url, audio_url, pdf_url, sermon_date, category, tags } = req.body
    if (!title || !preacher) return res.status(400).json({ success: false, error: 'Titre et prédicateur requis' })

    const result = await query(
      `INSERT INTO sermons (title, description, preacher, video_url, audio_url, pdf_url, sermon_date, category, tags, is_published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, TRUE) RETURNING id`,
      [title, description || '', preacher, video_url || null, audio_url || null,
       pdf_url || null, sermon_date || null, category || 'enseignement', tags || null]
    )
    await logActivity(req.user!.id, 'CREATE_SERMON', 'sermons', result.rows[0].id, { title, preacher }, req.ip)
    return res.status(201).json({ success: true, id: result.rows[0].id })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/sermons/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, preacher, video_url, audio_url, pdf_url, sermon_date, category, tags, is_published } = req.body
    await query(
      `UPDATE sermons SET title=$1, description=$2, preacher=$3, video_url=$4, audio_url=$5,
       pdf_url=$6, sermon_date=$7, category=$8, tags=$9, is_published=$10 WHERE id=$11`,
      [title, description || '', preacher, video_url || null, audio_url || null,
       pdf_url || null, sermon_date || null, category || 'enseignement', tags || null,
       is_published !== false, req.params.id]
    )
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.delete('/sermons/:id', async (req: AuthRequest, res: Response) => {
  try {
    await query('UPDATE sermons SET is_published=FALSE WHERE id=$1', [req.params.id])
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== PHOTOS / GALERIE =====
adminRoutes.get('/photos', async (_req: Request, res: Response) => {
  try {
    const result = await query('SELECT * FROM photos ORDER BY created_at DESC LIMIT 100')
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.post('/photos', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, url, category, event_id } = req.body
    if (!url) return res.status(400).json({ success: false, error: 'URL requise' })

    const result = await query(
      `INSERT INTO photos (title, description, url, category, event_id, uploaded_by)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [title || '', description || '', url, category || 'general', event_id || null, req.user!.id]
    )
    return res.status(201).json({ success: true, id: result.rows[0].id })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.delete('/photos/:id', async (req: AuthRequest, res: Response) => {
  try {
    await query('UPDATE photos SET is_active=FALSE WHERE id=$1', [req.params.id])
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== UTILISATEURS (super_admin seulement) =====
adminRoutes.get('/users', requireRole('super_admin'), async (_req: Request, res: Response) => {
  try {
    const result = await query(
      'SELECT id, email, name, role, is_active, last_login, created_at FROM users ORDER BY created_at DESC'
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

adminRoutes.put('/users/:id', requireRole('super_admin'), async (req: AuthRequest, res: Response) => {
  try {
    const { name, role, is_active } = req.body
    await query('UPDATE users SET name=$1, role=$2, is_active=$3 WHERE id=$4', [name, role, is_active !== false, req.params.id])
    await logActivity(req.user!.id, 'UPDATE_USER', 'users', parseInt(req.params.id), { role }, req.ip)
    return res.json({ success: true })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})

// ===== LOGS D'ACTIVITÉ =====
adminRoutes.get('/logs', requireRole('super_admin', 'pasteur'), async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string || '100')
    const result = await query(
      `SELECT l.*, u.name AS user_name FROM activity_logs l
       LEFT JOIN users u ON l.user_id = u.id
       ORDER BY l.created_at DESC LIMIT $1`,
      [limit]
    )
    return res.json({ success: true, data: result.rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Erreur DB' })
  }
})
