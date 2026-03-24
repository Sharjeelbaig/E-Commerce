import { Router } from 'express'
import { register, login, firebaseLogin, getMe } from '../controllers/auth.controller'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.post('/firebase', firebaseLogin)
router.get('/me', requireAuth, getMe)

export default router
