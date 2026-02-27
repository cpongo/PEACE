import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { query } from '../db/pool.js'

export interface AuthRequest extends Request {
  user?: {
    id: number
    email: string
    name: string
    role: string
  }
}

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Token manquant ou invalide' })
    }

    const token = authHeader.substring(7)
    const secret = process.env.JWT_SECRET || 'chapelle_secret'
    const decoded = jwt.verify(token, secret) as { id: number; email: string; role: string }

    // Vérifier que l'utilisateur existe encore en DB
    const result = await query(
      'SELECT id, email, name, role, is_active FROM users WHERE id = $1',
      [decoded.id]
    )

    if (result.rows.length === 0 || !result.rows[0].is_active) {
      return res.status(401).json({ success: false, error: 'Compte désactivé ou introuvable' })
    }

    req.user = result.rows[0]
    next()
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Token invalide ou expiré' })
  }
}

// Middleware de vérification de rôle
export const requireRole = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Non authentifié' })
    }
    if (roles.includes(req.user.role) || req.user.role === 'super_admin') {
      return next()
    }
    return res.status(403).json({ success: false, error: 'Accès interdit - permissions insuffisantes' })
  }
}

// Logger d'activité
export const logActivity = async (
  userId: number | undefined,
  action: string,
  resource: string,
  resourceId?: number,
  details?: object,
  ipAddress?: string
) => {
  try {
    await query(
      `INSERT INTO activity_logs (user_id, action, resource, resource_id, ip_address, details)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [userId || null, action, resource, resourceId || null, ipAddress || null, details ? JSON.stringify(details) : null]
    )
  } catch (err) {
    console.error('Erreur log activité:', err)
  }
}
