import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/jwt'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export interface AuthRequest extends Request {
  user?: any;
}

export const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Unauthorized - No token provided' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = verifyToken(token)

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    })

    if (!user) {
      return res.status(401).json({ success: false, message: 'Unauthorized - User no longer exists' })
    }

    // Attach user to req object
    req.user = user
    next()
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Unauthorized - Invalid token' })
  }
}
