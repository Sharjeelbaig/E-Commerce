import { Request, Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'
import { hashPassword, comparePassword } from '../utils/password'
import { signToken } from '../utils/jwt'
import { AuthRequest } from '../middleware/auth'
import { firebaseAdmin } from '../utils/firebase'

const prisma = new PrismaClient()

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1)
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
})

export const register = async (req: Request, res: Response) => {
  try {
    const data = registerSchema.parse(req.body)
    
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email }
    })
    
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already in use' })
    }

    const passwordHash = await hashPassword(data.password)

    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName
      }
    })

    const token = signToken(user.id)
    
    const { passwordHash: _ph, ...userWithoutPassword } = user

    res.status(201).json({
      success: true,
      data: {
        user: userWithoutPassword,
        token
      }
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: 'Invalid input', errors: error.errors })
    }
    console.error('Register error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body)
    
    const user = await prisma.user.findUnique({
      where: { email: data.email }
    })
    
    if (!user || (!user.passwordHash && data.password)) {
      return res.status(401).json({ success: false, message: 'Invalid credentials or user created via Google Auth' })
    }

    if (user.passwordHash) {
      const isMatch = await comparePassword(data.password, user.passwordHash)
      
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' })
      }
    }

    const token = signToken(user.id)
    const { passwordHash: _ph, ...userWithoutPassword } = user

    res.status(200).json({
      success: true,
      data: {
        user: userWithoutPassword,
        token
      }
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: 'Invalid input' })
    }
    console.error('Login error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const firebaseLogin = async (req: Request, res: Response) => {
  try {
    const { idToken, firstName, lastName } = req.body;
    
    if (!idToken) {
      return res.status(400).json({ success: false, message: 'ID token is required' })
    }

    // Verify the Firebase ID token
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(idToken);
    const email = decodedToken.email;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required from token' })
    }

    // Upsert user in the local database
    let user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      // First name and last name can be passed from frontend (for register) or derived from token name
      const nameParts = (decodedToken.name || '').split(' ');
      const fName = firstName || nameParts[0] || 'User';
      const lName = lastName || nameParts.slice(1).join(' ') || '';

      user = await prisma.user.create({
        data: {
          email,
          firstName: fName,
          lastName: lName,
          // passwordHash is omitted to be null
        }
      });
    }

    // Issue custom JWT for our app
    const token = signToken(user.id);
    const { passwordHash: _ph, ...userWithoutPassword } = user;

    res.status(200).json({
      success: true,
      data: {
        user: userWithoutPassword,
        token
      }
    });

  } catch (error) {
    console.error('Firebase login error:', error);
    res.status(401).json({ success: false, message: 'Invalid or expired Firebase token' });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' })
  }
  
  const { passwordHash: _ph, ...userWithoutPassword } = req.user
  res.status(200).json({ success: true, data: { user: userWithoutPassword } })
}
