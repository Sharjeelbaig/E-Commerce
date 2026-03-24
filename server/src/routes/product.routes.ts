import { Router } from 'express'
import { getProducts, getProductById, getCategories } from '../controllers/product.controller'

const router = Router()

router.get('/categories', getCategories)
router.get('/', getProducts)
router.get('/:id', getProductById)

export default router
