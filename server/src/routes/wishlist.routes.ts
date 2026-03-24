import { Router } from 'express'
import { getWishlist, toggleWishlistItem, clearWishlist } from '../controllers/wishlist.controller'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.use(requireAuth)

router.get('/', getWishlist)
router.post('/toggle', toggleWishlistItem)
router.delete('/', clearWishlist)

export default router
