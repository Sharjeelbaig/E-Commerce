import { Response } from 'express'
import { PrismaClient } from '@prisma/client'
import { AuthRequest } from '../middleware/auth'

const prisma = new PrismaClient()

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        addresses: true,
        paymentMethods: true
      }
    })

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    const { passwordHash: _ph, ...userWithoutPassword } = user
    res.status(200).json({ success: true, data: { user: userWithoutPassword } })
  } catch (error) {
    console.error('getProfile error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { firstName, lastName, email } = req.body
    
    // Check if email is taken
    if (email && email !== req.user.email) {
      const existing = await prisma.user.findUnique({ where: { email } })
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already in use' })
      }
    }

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(firstName && { firstName }),
        ...(lastName && { lastName }),
        ...(email && { email })
      },
      include: {
        addresses: true,
        paymentMethods: true
      }
    })

    const { passwordHash: _ph, ...userWithoutPassword } = updated
    res.status(200).json({ success: true, data: { user: userWithoutPassword } })
  } catch (error) {
    console.error('updateProfile error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

// Addresses

export const addAddress = async (req: AuthRequest, res: Response) => {
  try {
    const addressData = req.body
    
    if (addressData.isDefault) {
      // Unset other defaults of the same type
      await prisma.address.updateMany({
        where: { userId: req.user.id, type: addressData.type, isDefault: true },
        data: { isDefault: false }
      })
    } else {
      // If this is the first address, make it default
      const count = await prisma.address.count({ where: { userId: req.user.id, type: addressData.type } })
      if (count === 0) addressData.isDefault = true
    }

    const newAddress = await prisma.address.create({
      data: {
        ...addressData,
        userId: req.user.id
      }
    })

    res.status(201).json({ success: true, data: { address: newAddress } })
  } catch (error) {
    console.error('addAddress error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const updateAddress = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const addressData = req.body

    const existing = await prisma.address.findFirst({ where: { id, userId: req.user.id } })
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Address not found' })
    }

    if (addressData.isDefault) {
      await prisma.address.updateMany({
        where: { userId: req.user.id, type: existing.type, isDefault: true, id: { not: id } },
        data: { isDefault: false }
      })
    }

    const updatedAddress = await prisma.address.update({
      where: { id },
      data: addressData
    })

    res.status(200).json({ success: true, data: { address: updatedAddress } })
  } catch (error) {
    console.error('updateAddress error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const deleteAddress = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    
    const existing = await prisma.address.findFirst({ where: { id, userId: req.user.id } })
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Address not found' })
    }

    await prisma.address.delete({ where: { id } })
    
    // If it was default, make another one default
    if (existing.isDefault) {
      const nextOne = await prisma.address.findFirst({ where: { userId: req.user.id, type: existing.type } })
      if (nextOne) {
        await prisma.address.update({ where: { id: nextOne.id }, data: { isDefault: true } })
      }
    }

    res.status(200).json({ success: true, message: 'Address deleted' })
  } catch (error) {
    console.error('deleteAddress error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

// Payment Methods

export const addPaymentMethod = async (req: AuthRequest, res: Response) => {
  try {
    const data = req.body
    
    if (data.isDefault) {
      await prisma.paymentMethod.updateMany({
        where: { userId: req.user.id, isDefault: true },
        data: { isDefault: false }
      })
    } else {
      const count = await prisma.paymentMethod.count({ where: { userId: req.user.id } })
      if (count === 0) data.isDefault = true
    }

    const paymentMethod = await prisma.paymentMethod.create({
      data: {
        ...data,
        userId: req.user.id
      }
    })

    res.status(201).json({ success: true, data: { paymentMethod } })
  } catch (error) {
    console.error('addPaymentMethod error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const deletePaymentMethod = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    
    const existing = await prisma.paymentMethod.findFirst({ where: { id, userId: req.user.id } })
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Payment method not found' })
    }

    await prisma.paymentMethod.delete({ where: { id } })
    
    if (existing.isDefault) {
      const nextOne = await prisma.paymentMethod.findFirst({ where: { userId: req.user.id } })
      if (nextOne) {
        await prisma.paymentMethod.update({ where: { id: nextOne.id }, data: { isDefault: true } })
      }
    }

    res.status(200).json({ success: true, message: 'Payment method deleted' })
  } catch (error) {
    console.error('deletePaymentMethod error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
