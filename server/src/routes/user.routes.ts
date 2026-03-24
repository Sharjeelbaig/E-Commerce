import { Router } from 'express'
import { getProfile, updateProfile, addAddress, updateAddress, deleteAddress, addPaymentMethod, deletePaymentMethod } from '../controllers/user.controller'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.use(requireAuth)

router.get('/profile', getProfile)
router.put('/profile', updateProfile)

router.post('/addresses', addAddress)
router.put('/addresses/:id', updateAddress)
router.delete('/addresses/:id', deleteAddress)

router.post('/payment-methods', addPaymentMethod)
router.delete('/payment-methods/:id', deletePaymentMethod)

export default router
