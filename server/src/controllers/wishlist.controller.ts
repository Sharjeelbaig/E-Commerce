import { Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { AuthRequest } from '../middleware/auth'

const prisma = new PrismaClient()

export const getWishlist = async (req: AuthRequest, res: Response) => {
  try {
    const items = await prisma.wishlistItem.findMany({
      where: { userId: req.user.id },
      include: {
        product: {
          include: { category: true }
        }
      }
    })

    const parsedItems = items.map(item => ({
      ...item,
      product: {
        ...item.product,
        images: JSON.parse(item.product.images),
        tags: JSON.parse(item.product.tags),
        features: item.product.features ? JSON.parse(item.product.features) : [],
        specifications: item.product.specs ? JSON.parse(item.product.specs) : {},
        category: item.product.category?.slug || item.product.categoryId
      }
    }))

    res.status(200).json({ success: true, data: { wishlist: parsedItems } })
  } catch (error) {
    console.error('getWishlist error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const toggleWishlistItem = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body
    
    const existing = await prisma.wishlistItem.findUnique({
      where: {
        userId_productId: {
          userId: req.user.id,
          productId
        }
      }
    })

    if (existing) {
      await prisma.wishlistItem.delete({ where: { id: existing.id } })
      return res.status(200).json({ success: true, message: 'Removed from wishlist', action: 'removed' })
    } else {
      const added = await prisma.wishlistItem.create({
        data: {
          userId: req.user.id,
          productId
        }
      })
      return res.status(201).json({ success: true, data: { wishlistItem: added }, action: 'added' })
    }
  } catch (error) {
    console.error('toggleWishlistItem error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const clearWishlist = async (req: AuthRequest, res: Response) => {
  try {
    await prisma.wishlistItem.deleteMany({
      where: { userId: req.user.id }
    })
    res.status(200).json({ success: true, message: 'Wishlist cleared' })
  } catch (error) {
    console.error('clearWishlist error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
