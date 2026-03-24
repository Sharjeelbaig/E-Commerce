import { Router } from 'express'
import { getCart, addToCart, updateQuantity, removeFromCart, clearCart } from '../controllers/cart.controller'
import { requireAuth } from '../middleware/auth'

const router = Router()

// All cart routes require authentication
router.use(requireAuth)

router.get('/', getCart)
router.post('/', addToCart)
router.put('/:itemId', updateQuantity)
router.delete('/:itemId', removeFromCart)
router.delete('/all/clear', clearCart) // use explicit path to avoid conflict with /:itemId

export default router
