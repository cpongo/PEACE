import { Router, Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { query } from '../db/pool.js'
import { authMiddleware, AuthRequest, logActivity } from '../middleware/auth.js'

export const authRoutes = Router()

// ============ LOGIN ============
authRoutes.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email et mot de passe requis' })
    }

    const result = await query(
      'SELECT * FROM users WHERE email = $1 AND is_active = TRUE',
      [email.toLowerCase()]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({ success: false, error: 'Identifiants incorrects' })
    }

    const user = result.rows[0]
    const isValidPassword = await bcrypt.compare(password, user.password_hash)

    if (!isValidPassword) {
      return res.status(401).json({ success: false, error: 'Identifiants incorrects' })
    }

    // Mise à jour last_login
    await query('UPDATE users SET last_login = NOW() WHERE id = $1', [user.id])

    const secret = process.env.JWT_SECRET || 'chapelle_secret'
    const expiresIn = process.env.JWT_EXPIRES_IN || '7d'
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      secret,
      { expiresIn } as jwt.SignOptions
    )

    await logActivity(user.id, 'LOGIN', 'users', user.id, {}, req.ip)

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    })
  } catch (err) {
    console.error('Erreur login:', err)
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ============ PROFIL UTILISATEUR ============
authRoutes.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
  return res.json({ success: true, user: req.user })
})

// ============ CHANGER MOT DE PASSE ============
authRoutes.post('/change-password', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, error: 'Mots de passe requis' })
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, error: 'Le mot de passe doit avoir au moins 8 caractères' })
    }

    const result = await query('SELECT password_hash FROM users WHERE id = $1', [req.user!.id])
    const isValid = await bcrypt.compare(currentPassword, result.rows[0].password_hash)

    if (!isValid) {
      return res.status(400).json({ success: false, error: 'Mot de passe actuel incorrect' })
    }

    const newHash = await bcrypt.hash(newPassword, 12)
    await query('UPDATE users SET password_hash = $1 WHERE id = $2', [newHash, req.user!.id])

    await logActivity(req.user!.id, 'CHANGE_PASSWORD', 'users', req.user!.id, {}, req.ip)

    return res.json({ success: true, message: 'Mot de passe modifié avec succès' })
  } catch (err) {
    console.error('Erreur changement mot de passe:', err)
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})

// ============ CRÉER UTILISATEUR (super_admin seulement) ============
authRoutes.post('/register', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user!.role !== 'super_admin') {
      return res.status(403).json({ success: false, error: 'Accès interdit' })
    }

    const { email, password, name, role } = req.body
    if (!email || !password || !name) {
      return res.status(400).json({ success: false, error: 'Email, mot de passe et nom requis' })
    }

    const existing = await query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()])
    if (existing.rows.length > 0) {
      return res.status(409).json({ success: false, error: 'Email déjà utilisé' })
    }

    const hash = await bcrypt.hash(password, 12)
    const result = await query(
      `INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role`,
      [email.toLowerCase(), hash, name, role || 'membre']
    )

    await logActivity(req.user!.id, 'CREATE_USER', 'users', result.rows[0].id, { email, role }, req.ip)

    return res.status(201).json({ success: true, user: result.rows[0] })
  } catch (err) {
    console.error('Erreur création utilisateur:', err)
    return res.status(500).json({ success: false, error: 'Erreur serveur' })
  }
})
