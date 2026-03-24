import { Request, Response } from 'express'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { search, category, minPrice, maxPrice, sort, page = 1, limit = 20 } = req.query
    
    // Build where clause
    const where: any = {}
    
    if (search) {
      where.OR = [
        { name: { contains: String(search) } }, // sqlite case insensitivity depends on prisma pragmas or is native depending on setup
        { description: { contains: String(search) } },
        { tags: { contains: String(search) } }
      ]
    }
    
    if (category) {
      where.OR = [
        { categoryId: String(category) },
        { subcategory: String(category) }
      ]
    }
    
    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(String(minPrice))
      if (maxPrice) where.price.lte = parseFloat(String(maxPrice))
    }

    // Build orderBy clause
    let orderBy: any = { createdAt: 'desc' }
    if (sort === 'price-low-high') orderBy = { price: 'asc' }
    if (sort === 'price-high-low') orderBy = { price: 'desc' }
    if (sort === 'rating') orderBy = { rating: 'desc' }
    if (sort === 'reviews') orderBy = { reviewCount: 'desc' }

    const skip = (Number(page) - 1) * Number(limit)
    const take = Number(limit)

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take,
        include: { category: true }
      }),
      prisma.product.count({ where })
    ])

    // Parse JSON fields
    const parsedProducts = products.map((p: any) => ({
      ...p,
      images: JSON.parse(p.images),
      tags: JSON.parse(p.tags),
      features: p.features ? JSON.parse(p.features) : [],
      specifications: p.specs ? JSON.parse(p.specs) : {},
      category: p.category?.slug || p.categoryId
    }))

    res.status(200).json({
      success: true,
      data: {
        products: parsedProducts,
        pagination: {
          total,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(total / Number(limit))
        }
      }
    })
  } catch (error) {
    console.error('getProducts error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        reviews: {
          include: { user: { select: { firstName: true, lastName: true, id: true } } },
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' })
    }

    const parsedProduct = {
      ...product,
      images: JSON.parse(product.images),
      tags: JSON.parse(product.tags),
      features: product.features ? JSON.parse(product.features) : [],
      specifications: product.specs ? JSON.parse(product.specs) : {},
      category: product.category?.slug || product.categoryId
    }

    res.status(200).json({ success: true, data: { product: parsedProduct } })
  } catch (error) {
    console.error('getProductById error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      include: { children: true },
      where: { parentId: null }
    })
    
    res.status(200).json({ success: true, data: { categories } })
  } catch (error) {
    console.error('getCategories error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
