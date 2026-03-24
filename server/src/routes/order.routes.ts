import { Router } from 'express'
import { getOrders, getOrderById, createOrder } from '../controllers/order.controller'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.use(requireAuth)

router.get('/', getOrders)
router.post('/', createOrder)
router.get('/:id', getOrderById)

export default router
