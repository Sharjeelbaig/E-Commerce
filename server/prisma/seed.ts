import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')
  
  // Clear existing data
  await prisma.review.deleteMany()
  await prisma.wishlistItem.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.paymentMethod.deleteMany()
  await prisma.address.deleteMany()
  await prisma.user.deleteMany()
  
  // Create a default user
  const passwordHash = await bcrypt.hash('password123', 10)
  const user = await prisma.user.create({
    data: {
      email: 'john@example.com',
      passwordHash,
      firstName: 'John',
      lastName: 'Doe',
      addresses: {
        create: {
          type: 'shipping',
          isDefault: true,
          firstName: 'John',
          lastName: 'Doe',
          streetAddress: '123 Main St',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'United States',
          phone: '(555) 123-4567'
        }
      }
    }
  })
  console.log(`Created user: ${user.email}`)

  // Create categories and subcategories
  const electronics = await prisma.category.create({
    data: { name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and electronic devices' }
  })
  const smartphones = await prisma.category.create({
    data: { name: 'Smartphones', slug: 'smartphones', parentId: electronics.id }
  })
  const laptops = await prisma.category.create({
    data: { name: 'Laptops', slug: 'laptops', parentId: electronics.id }
  })
  const headphones = await prisma.category.create({
    data: { name: 'Headphones', slug: 'headphones', parentId: electronics.id }
  })
  const cameras = await prisma.category.create({
    data: { name: 'Cameras', slug: 'cameras', parentId: electronics.id }
  })

  const clothing = await prisma.category.create({
    data: { name: 'Clothing', slug: 'clothing', description: 'Fashion and apparel for all occasions' }
  })
  const mens = await prisma.category.create({
    data: { name: "Men's Clothing", slug: 'mens', parentId: clothing.id }
  })
  const womens = await prisma.category.create({
    data: { name: "Women's Clothing", slug: 'womens', parentId: clothing.id }
  })
  const accessories = await prisma.category.create({
    data: { name: 'Accessories', slug: 'accessories', parentId: clothing.id }
  })

  const home = await prisma.category.create({
    data: { name: 'Home & Garden', slug: 'home-garden', description: 'Everything for your home and garden' }
  })
  const furniture = await prisma.category.create({
    data: { name: 'Furniture', slug: 'furniture', parentId: home.id }
  })
  const kitchen = await prisma.category.create({
    data: { name: 'Kitchen', slug: 'kitchen', parentId: home.id }
  })

  const sports = await prisma.category.create({
    data: { name: 'Sports & Outdoors', slug: 'sports-outdoors', description: 'Gear for sports and outdoor activities' }
  })
  const fitness = await prisma.category.create({
    data: { name: 'Fitness', slug: 'fitness', parentId: sports.id }
  })
  const outdoor = await prisma.category.create({
    data: { name: 'Outdoor', slug: 'outdoor', parentId: sports.id }
  })

  // Create products
  const productsToCreate = [
    {
      id: 'iphone-15-pro',
      name: 'iPhone 15 Pro',
      description: 'The most advanced iPhone yet with titanium design and A17 Pro chip.',
      price: 999,
      salePrice: 899,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
        'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500'
      ]),
      categoryId: electronics.id,
      subcategory: 'smartphones',
      tags: JSON.stringify(['apple', 'smartphone', 'premium', 'new']),
      inStock: true,
      stockCount: 50,
      rating: 4.8,
      reviewCount: 1247,
      features: JSON.stringify(['A17 Pro chip', 'Pro camera system', 'Titanium design', '5G capable']),
      specs: JSON.stringify({
        'Display': '6.1-inch Super Retina XDR',
        'Chip': 'A17 Pro',
        'Camera': '48MP Main camera',
        'Battery': 'All-day battery life'
      })
    },
    {
      id: 'macbook-pro-m3',
      name: 'MacBook Pro 14" M3',
      description: 'Supercharged by the M3 chip, perfect for professionals.',
      price: 1599,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
      ]),
      categoryId: electronics.id,
      subcategory: 'laptops',
      tags: JSON.stringify(['apple', 'laptop', 'professional', 'm3']),
      inStock: true,
      stockCount: 25,
      rating: 4.9,
      reviewCount: 892,
      features: JSON.stringify(['M3 chip', '14-inch Liquid Retina XDR display', 'All-day battery', 'Multiple ports']),
      specs: JSON.stringify({
        'Chip': 'Apple M3',
        'Display': '14.2-inch Liquid Retina XDR',
        'Memory': 'Up to 32GB unified memory',
        'Storage': 'Up to 2TB SSD'
      })
    },
    {
      id: 'airpods-pro-2',
      name: 'AirPods Pro (2nd generation)',
      description: 'Adaptive Audio with Transparency and Active Noise Cancellation.',
      price: 249,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500',
        'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500'
      ]),
      categoryId: electronics.id,
      subcategory: 'headphones',
      tags: JSON.stringify(['apple', 'wireless', 'earbuds', 'noise-cancelling']),
      inStock: true,
      stockCount: 100,
      rating: 4.7,
      reviewCount: 2156,
      features: JSON.stringify(['Adaptive Audio', 'Active Noise Cancellation', 'Spatial Audio', 'MagSafe charging']),
      specs: JSON.stringify({
        'Chip': 'Apple H2',
        'Battery': 'Up to 6 hours listening time',
        'Case': 'MagSafe Charging Case',
        'Water Resistance': 'IPX4'
      })
    },
    {
      id: 'sony-camera-a7r5',
      name: 'Sony α7R V Camera',
      description: 'Full-frame mirrorless camera with 61MP resolution.',
      price: 3899,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500',
        'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500'
      ]),
      categoryId: electronics.id,
      subcategory: 'cameras',
      tags: JSON.stringify(['sony', 'camera', 'professional', 'mirrorless']),
      inStock: true,
      stockCount: 15,
      rating: 4.9,
      reviewCount: 456,
      features: JSON.stringify(['61MP Full-Frame Sensor', '8K Video', 'In-Body Stabilization', 'AI Autofocus']),
      specs: JSON.stringify({
        'Sensor': '61MP Full-Frame CMOS',
        'Video': '8K 24p / 4K 60p',
        'ISO': '100-32000',
        'Storage': 'Dual card slots'
      })
    },
    {
      id: 'premium-wool-coat',
      name: 'Premium Wool Overcoat',
      description: 'Luxurious wool blend overcoat for sophisticated style.',
      price: 299,
      salePrice: 199,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500',
        'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=500'
      ]),
      categoryId: clothing.id,
      subcategory: 'mens',
      tags: JSON.stringify(['wool', 'formal', 'winter', 'premium']),
      inStock: true,
      stockCount: 30,
      rating: 4.6,
      reviewCount: 189,
      features: JSON.stringify(['100% Wool', 'Dry Clean Only', 'Classic Fit', 'Lined Interior']),
      specs: JSON.stringify({
        'Material': '100% Wool',
        'Care': 'Dry Clean Only',
        'Origin': 'Made in Italy',
        'Fit': 'Classic'
      })
    },
    {
      id: 'silk-dress',
      name: 'Elegant Silk Evening Dress',
      description: 'Beautiful silk evening dress perfect for special occasions.',
      price: 189,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1566479179817-c7e0b55a1c0c?w=500',
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500'
      ]),
      categoryId: clothing.id,
      subcategory: 'womens',
      tags: JSON.stringify(['silk', 'dress', 'evening', 'elegant']),
      inStock: true,
      stockCount: 20,
      rating: 4.8,
      reviewCount: 234,
      features: JSON.stringify(['100% Silk', 'Hand Wash', 'Midi Length', 'A-Line Silhouette']),
      specs: JSON.stringify({
        'Material': '100% Silk',
        'Care': 'Hand Wash',
        'Length': 'Midi',
        'Style': 'A-Line'
      })
    },
    {
      id: 'leather-handbag',
      name: 'Genuine Leather Handbag',
      description: 'Handcrafted leather handbag with classic design.',
      price: 149,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500'
      ]),
      categoryId: clothing.id,
      subcategory: 'accessories',
      tags: JSON.stringify(['leather', 'handbag', 'accessories', 'classic']),
      inStock: true,
      stockCount: 45,
      rating: 4.5,
      reviewCount: 312,
      features: JSON.stringify(['Genuine Leather', 'Multiple Compartments', 'Adjustable Strap', 'Gold Hardware']),
      specs: JSON.stringify({
        'Material': 'Genuine Leather',
        'Dimensions': '12" x 8" x 4"',
        'Hardware': 'Gold-plated',
        'Care': 'Leather conditioner recommended'
      })
    },
    {
      id: 'modern-sofa',
      name: 'Modern 3-Seater Sofa',
      description: 'Contemporary sectional sofa with premium fabric upholstery.',
      price: 899,
      salePrice: 699,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
        'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500'
      ]),
      categoryId: home.id,
      subcategory: 'furniture',
      tags: JSON.stringify(['sofa', 'furniture', 'modern', 'living-room']),
      inStock: true,
      stockCount: 12,
      rating: 4.4,
      reviewCount: 156,
      features: JSON.stringify(['Premium Upholstery', 'Solid Wood Frame', 'High-Density Foam', 'Easy Assembly']),
      specs: JSON.stringify({
        'Dimensions': '84" W x 36" D x 32" H',
        'Frame': 'Solid hardwood',
        'Upholstery': 'Premium fabric',
        'Assembly': 'Required'
      })
    },
    {
      id: 'kitchen-mixer',
      name: 'Professional Stand Mixer',
      description: 'Heavy-duty stand mixer for all your baking needs.',
      price: 349,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500',
        'https://images.unsplash.com/photo-1556909114-4b44c4a47051?w=500'
      ]),
      categoryId: home.id,
      subcategory: 'kitchen',
      tags: JSON.stringify(['mixer', 'kitchen', 'appliance', 'baking']),
      inStock: true,
      stockCount: 25,
      rating: 4.7,
      reviewCount: 423,
      features: JSON.stringify(['6-Quart Bowl', '10 Speed Settings', 'Tilt-Head Design', 'Multiple Attachments']),
      specs: JSON.stringify({
        'Capacity': '6 Quarts',
        'Power': '325 Watts',
        'Speeds': '10 Speed Settings',
        'Warranty': '1 Year'
      })
    },
    {
      id: 'yoga-mat-premium',
      name: 'Premium Yoga Mat',
      description: 'Eco-friendly yoga mat with superior grip and cushioning.',
      price: 59,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500'
      ]),
      categoryId: sports.id,
      subcategory: 'fitness',
      tags: JSON.stringify(['yoga', 'mat', 'fitness', 'eco-friendly']),
      inStock: true,
      stockCount: 75,
      rating: 4.6,
      reviewCount: 687,
      features: JSON.stringify(['Non-Slip Surface', 'Eco-Friendly Material', 'Lightweight', 'Carrying Strap']),
      specs: JSON.stringify({
        'Material': 'Natural Rubber',
        'Dimensions': '72" x 24"',
        'Thickness': '6mm',
        'Weight': '2.5 lbs'
      })
    },
    {
      id: 'hiking-backpack',
      name: '40L Hiking Backpack',
      description: 'Durable hiking backpack with multiple compartments.',
      price: 129,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500'
      ]),
      categoryId: sports.id,
      subcategory: 'outdoor',
      tags: JSON.stringify(['backpack', 'hiking', 'outdoor', 'camping']),
      inStock: true,
      stockCount: 40,
      rating: 4.5,
      reviewCount: 298,
      features: JSON.stringify(['40L Capacity', 'Water Resistant', 'Padded Straps', 'Multiple Pockets']),
      specs: JSON.stringify({
        'Capacity': '40 Liters',
        'Material': 'Ripstop Nylon',
        'Weight': '2.8 lbs',
        'Features': 'Rain cover included'
      })
    }
  ]

  for (const prod of productsToCreate) {
    await prisma.product.create({ data: prod })
  }
  
  console.log('Seed completed successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
