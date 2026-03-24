import { Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { AuthRequest } from '../middleware/auth'

const prisma = new PrismaClient()

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.query
    const where: any = { userId: req.user.id }
    
    if (status) {
      where.status = String(status)
    }

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        items: true,
        shippingAddress: true,
        billingAddress: true
      }
    })

    res.status(200).json({ success: true, data: { orders } })
  } catch (error) {
    console.error('getOrders error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
        shippingAddress: true,
        billingAddress: true
      }
    })

    if (!order || order.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Order not found' })
    }

    res.status(200).json({ success: true, data: { order } })
  } catch (error) {
    console.error('getOrderById error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { shippingAddressId, billingAddressId, paymentMethod } = req.body
    const userId = req.user.id

    // Fetch user's cart
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: true }
    })

    if (cartItems.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' })
    }

    // Verify stock and calculate totals
    let subtotal = 0
    for (const item of cartItems) {
      if (!item.product.inStock || (item.product.stockCount && item.product.stockCount < item.quantity)) {
        return res.status(400).json({ success: false, message: `Product ${item.product.name} is out of stock or insufficient quantity` })
      }
      const price = item.product.salePrice || item.product.price
      subtotal += price * item.quantity
    }

    const tax = subtotal * 0.08
    const shipping = subtotal > 100 ? 0 : 9.99
    const total = subtotal + tax + shipping

    // Start transaction to create order, decrement stock, clear cart
    const order = await prisma.$transaction(async (tx) => {
      // 1. Create order
      const newOrder = await tx.order.create({
        data: {
          userId,
          shippingAddressId,
          billingAddressId,
          paymentMethod,
          paymentStatus: 'paid', // Fake payment success
          subtotal,
          tax,
          shipping,
          total,
          items: {
            create: cartItems.map(item => {
              const price = item.product.salePrice || item.product.price
              const images = JSON.parse(item.product.images)
              return {
                productId: item.productId,
                productName: item.product.name,
                quantity: item.quantity,
                price,
                total: price * item.quantity,
                image: images[0] || ''
              }
            })
          }
        },
        include: {
          items: true,
          shippingAddress: true,
          billingAddress: true
        }
      })

      // 2. Decrement stock
      for (const item of cartItems) {
        if (item.product.stockCount) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stockCount: { decrement: item.quantity } }
          })
        }
      }

      // 3. Clear cart
      await tx.cartItem.deleteMany({ where: { userId } })

      return newOrder
    })

    res.status(201).json({ success: true, data: { order } })
  } catch (error) {
    console.error('createOrder error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
