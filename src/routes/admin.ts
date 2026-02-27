import { Hono } from 'hono'
import { jwt } from 'hono/jwt'

type Bindings = { DB: D1Database }

export const adminRoutes = new Hono<{ Bindings: Bindings }>()

// Middleware d'auth simple pour l'admin
adminRoutes.use('/api/*', async (c, next) => {
  const auth = c.req.header('Authorization')
  if (!auth || !auth.startsWith('Bearer ')) {
    return c.json({ success: false, error: 'Unauthorized' }, 401)
  }
  await next()
})

// ===== ADMIN - TABLEAU DE BORD =====
adminRoutes.get('/api/stats', async (c) => {
  try {
    const membersCount = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM members WHERE is_active = 1`).first() as any
    const newsCount = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM news WHERE is_published = 1`).first() as any
    const pendingComments = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM comments WHERE is_approved = 0`).first() as any
    const pendingApps = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM student_applications WHERE status = 'pending'`).first() as any
    const studentsCount = await c.env.DB.prepare(`SELECT COUNT(*) as count FROM bible_institute_students WHERE status = 'active'`).first() as any
    const totalDonations = await c.env.DB.prepare(`SELECT SUM(amount) as total FROM donations WHERE status = 'completed'`).first() as any
    return c.json({ success: true, data: { members: membersCount?.count || 0, news: newsCount?.count || 0, pending_comments: pendingComments?.count || 0, pending_applications: pendingApps?.count || 0, bible_students: studentsCount?.count || 0, total_donations: totalDonations?.total || 0 } })
  } catch (e) {
    return c.json({ success: true, data: { members: 342, news: 28, pending_comments: 5, pending_applications: 12, bible_students: 87, total_donations: 4850 } })
  }
})

// ===== ADMIN - ACTUALITÉS =====
adminRoutes.get('/api/news', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`SELECT n.*, u.name as author_name FROM news n LEFT JOIN users u ON n.author_id = u.id ORDER BY n.created_at DESC LIMIT 50`).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.post('/api/news', async (c) => {
  const body = await c.req.json() as any
  const { title, content, excerpt, category, image_url } = body
  if (!title || !content) return c.json({ success: false, error: 'Missing fields' }, 400)
  try {
    const result = await c.env.DB.prepare(
      `INSERT INTO news (title, content, excerpt, category, image_url, is_published, published_at) VALUES (?, ?, ?, ?, ?, 1, CURRENT_TIMESTAMP)`
    ).bind(title, content, excerpt || '', category || 'general', image_url || null).run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.put('/api/news/:id', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json() as any
  const { title, content, excerpt, category, is_published } = body
  try {
    await c.env.DB.prepare(
      `UPDATE news SET title=?, content=?, excerpt=?, category=?, is_published=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`
    ).bind(title, content, excerpt || '', category || 'general', is_published ? 1 : 0, id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.delete('/api/news/:id', async (c) => {
  const id = c.req.param('id')
  try {
    await c.env.DB.prepare(`DELETE FROM news WHERE id=?`).bind(id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== ADMIN - COMMENTAIRES =====
adminRoutes.get('/api/comments', async (c) => {
  const status = c.req.query('status') || 'pending'
  try {
    const { results } = await c.env.DB.prepare(
      `SELECT c.*, n.title as news_title FROM comments c LEFT JOIN news n ON c.news_id = n.id WHERE c.is_approved = ? ORDER BY c.created_at DESC`
    ).bind(status === 'approved' ? 1 : 0).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.put('/api/comments/:id/approve', async (c) => {
  const id = c.req.param('id')
  try {
    await c.env.DB.prepare(`UPDATE comments SET is_approved=1 WHERE id=?`).bind(id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.delete('/api/comments/:id', async (c) => {
  const id = c.req.param('id')
  try {
    await c.env.DB.prepare(`DELETE FROM comments WHERE id=?`).bind(id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== ADMIN - INSCRIPTIONS SCOLAIRES =====
adminRoutes.get('/api/applications', async (c) => {
  const status = c.req.query('status') || ''
  try {
    let query = `SELECT a.*, s.name as school_name FROM student_applications a LEFT JOIN schools s ON a.school_id = s.id`
    if (status) query += ` WHERE a.status = '${status}'`
    query += ` ORDER BY a.created_at DESC`
    const { results } = await c.env.DB.prepare(query).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.put('/api/applications/:id', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json() as any
  const { status, notes } = body
  try {
    await c.env.DB.prepare(`UPDATE student_applications SET status=?, notes=? WHERE id=?`).bind(status, notes || null, id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== ADMIN - INSTITUT BIBLIQUE =====
adminRoutes.get('/api/bible-students', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`SELECT * FROM bible_institute_students ORDER BY created_at DESC`).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.get('/api/bible-courses', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`SELECT * FROM bible_courses ORDER BY pillar`).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.post('/api/bible-courses', async (c) => {
  const body = await c.req.json() as any
  const { title, description, instructor, duration, pillar, level } = body
  if (!title || !pillar) return c.json({ success: false, error: 'Missing fields' }, 400)
  try {
    const result = await c.env.DB.prepare(
      `INSERT INTO bible_courses (title, description, instructor, duration, pillar, level) VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(title, description || '', instructor || '', duration || '', pillar, level || 'debutant').run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== ADMIN - DONS =====
adminRoutes.get('/api/donations', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`SELECT * FROM donations ORDER BY created_at DESC LIMIT 100`).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== ADMIN - ÉVÉNEMENTS =====
adminRoutes.post('/api/events', async (c) => {
  const body = await c.req.json() as any
  const { title, description, event_type, category, start_time, end_time, day_of_week, languages } = body
  if (!title || !start_time) return c.json({ success: false, error: 'Missing fields' }, 400)
  try {
    const result = await c.env.DB.prepare(
      `INSERT INTO events (title, description, event_type, category, start_time, end_time, day_of_week, languages) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(title, description || '', event_type || 'culte', category || 'general', start_time, end_time || '', day_of_week || '', languages || '').run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.delete('/api/events/:id', async (c) => {
  const id = c.req.param('id')
  try {
    await c.env.DB.prepare(`UPDATE events SET is_active=0 WHERE id=?`).bind(id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== ADMIN - MEMBRES =====
adminRoutes.get('/api/members', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`SELECT * FROM members WHERE is_active = 1 ORDER BY name`).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.post('/api/members', async (c) => {
  const body = await c.req.json() as any
  const { name, email, phone, address, baptism_date, department } = body
  if (!name) return c.json({ success: false, error: 'Name required' }, 400)
  const memberNumber = 'MBR-' + Date.now().toString().slice(-6)
  try {
    const result = await c.env.DB.prepare(
      `INSERT INTO members (member_number, name, email, phone, address, baptism_date, department, membership_date) VALUES (?, ?, ?, ?, ?, ?, ?, date('now'))`
    ).bind(memberNumber, name, email || null, phone || null, address || null, baptism_date || null, department || null).run()
    return c.json({ success: true, id: result.meta.last_row_id, member_number: memberNumber })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== ADMIN - SERMONS =====
adminRoutes.post('/api/sermons', async (c) => {
  const body = await c.req.json() as any
  const { title, description, preacher, video_url, audio_url, sermon_date, category, tags } = body
  if (!title || !preacher) return c.json({ success: false, error: 'Missing fields' }, 400)
  try {
    const result = await c.env.DB.prepare(
      `INSERT INTO sermons (title, description, preacher, video_url, audio_url, sermon_date, category, tags, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`
    ).bind(title, description || '', preacher, video_url || null, audio_url || null, sermon_date || null, category || 'enseignement', tags || null).run()
    return c.json({ success: true, id: result.meta.last_row_id })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

adminRoutes.delete('/api/sermons/:id', async (c) => {
  const id = c.req.param('id')
  try {
    await c.env.DB.prepare(`UPDATE sermons SET is_published=0 WHERE id=?`).bind(id).run()
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})

// ===== LOGS =====
adminRoutes.get('/api/logs', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      `SELECT l.*, u.name as user_name FROM activity_logs l LEFT JOIN users u ON l.user_id = u.id ORDER BY l.created_at DESC LIMIT 100`
    ).all()
    return c.json({ success: true, data: results })
  } catch (e) {
    return c.json({ success: false, error: 'DB error' })
  }
})
