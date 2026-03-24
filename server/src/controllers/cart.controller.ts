import { Request, Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { AuthRequest } from '../middleware/auth'

const prisma = new PrismaClient()

export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: {
          include: { category: true }
        }
      }
    })

    const parsedItems = cartItems.map(item => ({
      ...item,
      selectedVariants: item.selectedVariants ? JSON.parse(item.selectedVariants) : undefined,
      product: {
        ...item.product,
        images: JSON.parse(item.product.images),
        tags: JSON.parse(item.product.tags),
        features: item.product.features ? JSON.parse(item.product.features) : [],
        specifications: item.product.specs ? JSON.parse(item.product.specs) : {},
        category: item.product.category?.slug || item.product.categoryId
      }
    }))

    res.status(200).json({ success: true, data: { cart: parsedItems } })
  } catch (error) {
    console.error('getCart error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id
    const { productId, quantity = 1, selectedVariants } = req.body
    
    const variantsStr = selectedVariants ? JSON.stringify(selectedVariants) : null
    
    // Check if product exists and in stock
    const product = await prisma.product.findUnique({ where: { id: productId } })
    if (!product || !product.inStock) {
      return res.status(400).json({ success: false, message: 'Product unavailable' })
    }

    // Upsert cart item
    let cartItem = await prisma.cartItem.findFirst({
      where: {
        userId,
        productId,
        selectedVariants: variantsStr
      }
    })

    if (cartItem) {
      cartItem = await prisma.cartItem.update({
        where: { id: cartItem.id },
        data: { quantity: cartItem.quantity + quantity }
      })
    } else {
      cartItem = await prisma.cartItem.create({
        data: {
          userId,
          productId,
          quantity,
          selectedVariants: variantsStr
        }
      })
    }

    res.status(200).json({ success: true, data: { cartItem } })
  } catch (error) {
    console.error('addToCart error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const updateQuantity = async (req: AuthRequest, res: Response) => {
  try {
    const { itemId } = req.params
    const { quantity } = req.body
    const userId = req.user.id

    const cartItem = await prisma.cartItem.findFirst({ where: { id: itemId, userId } })
    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Cart item not found' })
    }

    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: itemId } })
      return res.status(200).json({ success: true, message: 'Item removed' })
    }

    const updated = await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity }
    })

    res.status(200).json({ success: true, data: { cartItem: updated } })
  } catch (error) {
    console.error('updateQuantity error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const removeFromCart = async (req: AuthRequest, res: Response) => {
  try {
    const { itemId } = req.params
    const userId = req.user.id

    const cartItem = await prisma.cartItem.findFirst({ where: { id: itemId, userId } })
    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Cart item not found' })
    }

    await prisma.cartItem.delete({ where: { id: itemId } })
    res.status(200).json({ success: true, message: 'Item removed' })
  } catch (error) {
    console.error('removeFromCart error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const clearCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id
    await prisma.cartItem.deleteMany({ where: { userId } })
    res.status(200).json({ success: true, message: 'Cart cleared' })
  } catch (error) {
    console.error('clearCart error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
