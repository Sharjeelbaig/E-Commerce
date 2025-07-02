import { Product, Category, Review, Order } from '../types/ecommerce'

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets and electronic devices',
    subcategories: [
      { id: 'smartphones', name: 'Smartphones', slug: 'smartphones', parentId: 'electronics' },
      { id: 'laptops', name: 'Laptops', slug: 'laptops', parentId: 'electronics' },
      { id: 'headphones', name: 'Headphones', slug: 'headphones', parentId: 'electronics' },
      { id: 'cameras', name: 'Cameras', slug: 'cameras', parentId: 'electronics' },
    ]
  },
  {
    id: 'clothing',
    name: 'Clothing',
    slug: 'clothing',
    description: 'Fashion and apparel for all occasions',
    subcategories: [
      { id: 'mens', name: "Men's Clothing", slug: 'mens', parentId: 'clothing' },
      { id: 'womens', name: "Women's Clothing", slug: 'womens', parentId: 'clothing' },
      { id: 'accessories', name: 'Accessories', slug: 'accessories', parentId: 'clothing' },
    ]
  },
  {
    id: 'home',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Everything for your home and garden',
    subcategories: [
      { id: 'furniture', name: 'Furniture', slug: 'furniture', parentId: 'home' },
      { id: 'kitchen', name: 'Kitchen', slug: 'kitchen', parentId: 'home' },
      { id: 'garden', name: 'Garden', slug: 'garden', parentId: 'home' },
    ]
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    description: 'Gear for sports and outdoor activities',
    subcategories: [
      { id: 'fitness', name: 'Fitness', slug: 'fitness', parentId: 'sports' },
      { id: 'outdoor', name: 'Outdoor', slug: 'outdoor', parentId: 'sports' },
      { id: 'team-sports', name: 'Team Sports', slug: 'team-sports', parentId: 'sports' },
    ]
  }
]

export const products: Product[] = [
  // Electronics
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    description: 'The most advanced iPhone yet with titanium design and A17 Pro chip.',
    price: 999,
    salePrice: 899,
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500'
    ],
    category: 'electronics',
    subcategory: 'smartphones',
    tags: ['apple', 'smartphone', 'premium', 'new'],
    inStock: true,
    stockCount: 50,
    rating: 4.8,
    reviewCount: 1247,
    variants: [
      { id: 'color', name: 'Color', options: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'] },
      { id: 'storage', name: 'Storage', options: ['128GB', '256GB', '512GB', '1TB'] }
    ],
    features: ['A17 Pro chip', 'Pro camera system', 'Titanium design', '5G capable'],
    specifications: {
      'Display': '6.1-inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'Camera': '48MP Main camera',
      'Battery': 'All-day battery life'
    },
    createdAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 'macbook-pro-m3',
    name: 'MacBook Pro 14" M3',
    description: 'Supercharged by the M3 chip, perfect for professionals.',
    price: 1599,
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    ],
    category: 'electronics',
    subcategory: 'laptops',
    tags: ['apple', 'laptop', 'professional', 'm3'],
    inStock: true,
    stockCount: 25,
    rating: 4.9,
    reviewCount: 892,
    variants: [
      { id: 'color', name: 'Color', options: ['Space Gray', 'Silver'] },
      { id: 'memory', name: 'Memory', options: ['8GB', '16GB', '32GB'] },
      { id: 'storage', name: 'Storage', options: ['512GB', '1TB', '2TB'] }
    ],
    features: ['M3 chip', '14-inch Liquid Retina XDR display', 'All-day battery', 'Multiple ports'],
    specifications: {
      'Chip': 'Apple M3',
      'Display': '14.2-inch Liquid Retina XDR',
      'Memory': 'Up to 32GB unified memory',
      'Storage': 'Up to 2TB SSD'
    },
    createdAt: '2024-01-10T00:00:00Z'
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro (2nd generation)',
    description: 'Adaptive Audio with Transparency and Active Noise Cancellation.',
    price: 249,
    images: [
      'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500',
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500'
    ],
    category: 'electronics',
    subcategory: 'headphones',
    tags: ['apple', 'wireless', 'earbuds', 'noise-cancelling'],
    inStock: true,
    stockCount: 100,
    rating: 4.7,
    reviewCount: 2156,
    features: ['Adaptive Audio', 'Active Noise Cancellation', 'Spatial Audio', 'MagSafe charging'],
    specifications: {
      'Chip': 'Apple H2',
      'Battery': 'Up to 6 hours listening time',
      'Case': 'MagSafe Charging Case',
      'Water Resistance': 'IPX4'
    },
    createdAt: '2024-01-05T00:00:00Z'
  },
  {
    id: 'sony-camera-a7r5',
    name: 'Sony α7R V Camera',
    description: 'Full-frame mirrorless camera with 61MP resolution.',
    price: 3899,
    images: [
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500',
      'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500'
    ],
    category: 'electronics',
    subcategory: 'cameras',
    tags: ['sony', 'camera', 'professional', 'mirrorless'],
    inStock: true,
    stockCount: 15,
    rating: 4.9,
    reviewCount: 456,
    features: ['61MP Full-Frame Sensor', '8K Video', 'In-Body Stabilization', 'AI Autofocus'],
    specifications: {
      'Sensor': '61MP Full-Frame CMOS',
      'Video': '8K 24p / 4K 60p',
      'ISO': '100-32000',
      'Storage': 'Dual card slots'
    },
    createdAt: '2024-01-01T00:00:00Z'
  },

  // Clothing
  {
    id: 'premium-wool-coat',
    name: 'Premium Wool Overcoat',
    description: 'Luxurious wool blend overcoat for sophisticated style.',
    price: 299,
    salePrice: 199,
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=500'
    ],
    category: 'clothing',
    subcategory: 'mens',
    tags: ['wool', 'formal', 'winter', 'premium'],
    inStock: true,
    stockCount: 30,
    rating: 4.6,
    reviewCount: 189,
    variants: [
      { id: 'size', name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] },
      { id: 'color', name: 'Color', options: ['Charcoal', 'Navy', 'Camel'] }
    ],
    features: ['100% Wool', 'Dry Clean Only', 'Classic Fit', 'Lined Interior'],
    specifications: {
      'Material': '100% Wool',
      'Care': 'Dry Clean Only',
      'Origin': 'Made in Italy',
      'Fit': 'Classic'
    },
    createdAt: '2023-12-20T00:00:00Z'
  },
  {
    id: 'silk-dress',
    name: 'Elegant Silk Evening Dress',
    description: 'Beautiful silk evening dress perfect for special occasions.',
    price: 189,
    images: [
      'https://images.unsplash.com/photo-1566479179817-c7e0b55a1c0c?w=500',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500'
    ],
    category: 'clothing',
    subcategory: 'womens',
    tags: ['silk', 'dress', 'evening', 'elegant'],
    inStock: true,
    stockCount: 20,
    rating: 4.8,
    reviewCount: 234,
    variants: [
      { id: 'size', name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] },
      { id: 'color', name: 'Color', options: ['Black', 'Navy', 'Burgundy', 'Emerald'] }
    ],
    features: ['100% Silk', 'Hand Wash', 'Midi Length', 'A-Line Silhouette'],
    specifications: {
      'Material': '100% Silk',
      'Care': 'Hand Wash',
      'Length': 'Midi',
      'Style': 'A-Line'
    },
    createdAt: '2023-12-15T00:00:00Z'
  },
  {
    id: 'leather-handbag',
    name: 'Genuine Leather Handbag',
    description: 'Handcrafted leather handbag with classic design.',
    price: 149,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500'
    ],
    category: 'clothing',
    subcategory: 'accessories',
    tags: ['leather', 'handbag', 'accessories', 'classic'],
    inStock: true,
    stockCount: 45,
    rating: 4.5,
    reviewCount: 312,
    variants: [
      { id: 'color', name: 'Color', options: ['Black', 'Brown', 'Tan', 'Red'] }
    ],
    features: ['Genuine Leather', 'Multiple Compartments', 'Adjustable Strap', 'Gold Hardware'],
    specifications: {
      'Material': 'Genuine Leather',
      'Dimensions': '12" x 8" x 4"',
      'Hardware': 'Gold-plated',
      'Care': 'Leather conditioner recommended'
    },
    createdAt: '2023-12-10T00:00:00Z'
  },

  // Home & Garden
  {
    id: 'modern-sofa',
    name: 'Modern 3-Seater Sofa',
    description: 'Contemporary sectional sofa with premium fabric upholstery.',
    price: 899,
    salePrice: 699,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500'
    ],
    category: 'home',
    subcategory: 'furniture',
    tags: ['sofa', 'furniture', 'modern', 'living-room'],
    inStock: true,
    stockCount: 12,
    rating: 4.4,
    reviewCount: 156,
    variants: [
      { id: 'color', name: 'Color', options: ['Gray', 'Navy', 'Beige', 'Charcoal'] },
      { id: 'material', name: 'Material', options: ['Fabric', 'Leather'] }
    ],
    features: ['Premium Upholstery', 'Solid Wood Frame', 'High-Density Foam', 'Easy Assembly'],
    specifications: {
      'Dimensions': '84" W x 36" D x 32" H',
      'Frame': 'Solid hardwood',
      'Upholstery': 'Premium fabric',
      'Assembly': 'Required'
    },
    createdAt: '2023-12-05T00:00:00Z'
  },
  {
    id: 'kitchen-mixer',
    name: 'Professional Stand Mixer',
    description: 'Heavy-duty stand mixer for all your baking needs.',
    price: 349,
    images: [
      'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500',
      'https://images.unsplash.com/photo-1556909114-4b44c4a47051?w=500'
    ],
    category: 'home',
    subcategory: 'kitchen',
    tags: ['mixer', 'kitchen', 'appliance', 'baking'],
    inStock: true,
    stockCount: 25,
    rating: 4.7,
    reviewCount: 423,
    variants: [
      { id: 'color', name: 'Color', options: ['White', 'Black', 'Red', 'Silver'] }
    ],
    features: ['6-Quart Bowl', '10 Speed Settings', 'Tilt-Head Design', 'Multiple Attachments'],
    specifications: {
      'Capacity': '6 Quarts',
      'Power': '325 Watts',
      'Speeds': '10 Speed Settings',
      'Warranty': '1 Year'
    },
    createdAt: '2023-11-30T00:00:00Z'
  },

  // Sports & Outdoors
  {
    id: 'yoga-mat-premium',
    name: 'Premium Yoga Mat',
    description: 'Eco-friendly yoga mat with superior grip and cushioning.',
    price: 59,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500'
    ],
    category: 'sports',
    subcategory: 'fitness',
    tags: ['yoga', 'mat', 'fitness', 'eco-friendly'],
    inStock: true,
    stockCount: 75,
    rating: 4.6,
    reviewCount: 687,
    variants: [
      { id: 'color', name: 'Color', options: ['Purple', 'Blue', 'Green', 'Pink', 'Black'] },
      { id: 'thickness', name: 'Thickness', options: ['4mm', '6mm', '8mm'] }
    ],
    features: ['Non-Slip Surface', 'Eco-Friendly Material', 'Lightweight', 'Carrying Strap'],
    specifications: {
      'Material': 'Natural Rubber',
      'Dimensions': '72" x 24"',
      'Thickness': '6mm',
      'Weight': '2.5 lbs'
    },
    createdAt: '2023-11-25T00:00:00Z'
  },
  {
    id: 'hiking-backpack',
    name: '40L Hiking Backpack',
    description: 'Durable hiking backpack with multiple compartments.',
    price: 129,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500'
    ],
    category: 'sports',
    subcategory: 'outdoor',
    tags: ['backpack', 'hiking', 'outdoor', 'camping'],
    inStock: true,
    stockCount: 40,
    rating: 4.5,
    reviewCount: 298,
    variants: [
      { id: 'color', name: 'Color', options: ['Green', 'Gray', 'Blue', 'Orange'] }
    ],
    features: ['40L Capacity', 'Water Resistant', 'Padded Straps', 'Multiple Pockets'],
    specifications: {
      'Capacity': '40 Liters',
      'Material': 'Ripstop Nylon',
      'Weight': '2.8 lbs',
      'Features': 'Rain cover included'
    },
    createdAt: '2023-11-20T00:00:00Z'
  }
]

export const reviews: Review[] = [
  {
    id: 'review-1',
    productId: 'iphone-15-pro',
    userId: 'user-1',
    userName: 'John D.',
    rating: 5,
    title: 'Amazing phone!',
    comment: 'The camera quality is incredible and the titanium design feels premium.',
    createdAt: '2024-01-20T00:00:00Z',
    verified: true
  },
  {
    id: 'review-2',
    productId: 'iphone-15-pro',
    userId: 'user-2',
    userName: 'Sarah M.',
    rating: 4,
    title: 'Great upgrade',
    comment: 'Love the new features, battery life could be better.',
    createdAt: '2024-01-18T00:00:00Z',
    verified: true
  },
  {
    id: 'review-3',
    productId: 'macbook-pro-m3',
    userId: 'user-3',
    userName: 'Mike R.',
    rating: 5,
    title: 'Perfect for work',
    comment: 'Lightning fast performance for video editing and development work.',
    createdAt: '2024-01-15T00:00:00Z',
    verified: true
  },
  {
    id: 'review-4',
    productId: 'premium-wool-coat',
    userId: 'user-4',
    userName: 'Emily K.',
    rating: 5,
    title: 'Excellent quality',
    comment: 'Beautiful coat, fits perfectly and feels very luxurious.',
    createdAt: '2023-12-25T00:00:00Z',
    verified: true
  }
]

export const featuredProducts = products.filter(p => 
  ['iphone-15-pro', 'macbook-pro-m3', 'premium-wool-coat', 'modern-sofa'].includes(p.id)
)

export const bestSellers = products.filter(p => p.reviewCount > 400)

export const saleProducts = products.filter(p => p.salePrice && p.salePrice < p.price)

// Mock Orders Data
export const orders: Order[] = [
  {
    id: 'ord_001',
    userId: 'user_001',
    items: [
      {
        productId: 'iphone-15-pro',
        productName: 'iPhone 15 Pro',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
        price: 999.99,
        quantity: 1,
        total: 999.99
      },
      {
        productId: 'airpods-pro',
        productName: 'AirPods Pro',
        image: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400',
        price: 249.99,
        quantity: 1,
        total: 249.99
      }
    ],
    total: 1249.98,
    subtotal: 1249.98,
    tax: 0,
    shipping: 0,
    status: 'delivered',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-19T15:30:00Z',
    estimatedDelivery: '2024-01-20',
    shippingAddress: {
      id: 'addr_001',
      type: 'shipping',
      isDefault: true,
      firstName: 'John',
      lastName: 'Doe',
      streetAddress: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      phone: '+1 (555) 123-4567'
    },
    billingAddress: {
      id: 'addr_001',
      type: 'billing',
      isDefault: true,
      firstName: 'John',
      lastName: 'Doe',
      streetAddress: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      phone: '+1 (555) 123-4567'
    },
    paymentMethod: 'Visa ending in 4242',
    paymentStatus: 'paid',
    trackingNumber: 'TRK123456789'
  },
  {
    id: 'ord_002',
    userId: 'user_001',
    items: [
      {
        productId: 'modern-sofa',
        productName: 'Modern 3-Seat Sofa',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
        price: 1299.99,
        quantity: 1,
        total: 1299.99
      }
    ],
    total: 1399.99,
    subtotal: 1299.99,
    tax: 0,
    shipping: 100,
    status: 'shipped',
    createdAt: '2024-01-20T14:00:00Z',
    updatedAt: '2024-01-24T09:15:00Z',
    estimatedDelivery: '2024-01-27',
    shippingAddress: {
      id: 'addr_001',
      type: 'shipping',
      isDefault: true,
      firstName: 'John',
      lastName: 'Doe',
      streetAddress: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      phone: '+1 (555) 123-4567'
    },
    billingAddress: {
      id: 'addr_001',
      type: 'billing',
      isDefault: true,
      firstName: 'John',
      lastName: 'Doe',
      streetAddress: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      phone: '+1 (555) 123-4567'
    },
    paymentMethod: 'Visa ending in 4242',
    paymentStatus: 'paid',
    trackingNumber: 'TRK987654321'
  },
  {
    id: 'ord_003',
    userId: 'user_001',
    items: [
      {
        productId: 'premium-wool-coat',
        productName: 'Premium Wool Coat',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
        price: 299.99,
        quantity: 2,
        total: 599.98
      }
    ],
    total: 629.98,
    subtotal: 599.98,
    tax: 30,
    shipping: 0,
    status: 'processing',
    createdAt: '2024-01-25T11:30:00Z',
    updatedAt: '2024-01-25T11:30:00Z',
    estimatedDelivery: '2024-02-01',
    shippingAddress: {
      id: 'addr_002',
      type: 'shipping',
      isDefault: false,
      firstName: 'Jane',
      lastName: 'Smith',
      streetAddress: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      postalCode: '90210',
      country: 'US',
      phone: '+1 (555) 987-6543'
    },
    billingAddress: {
      id: 'addr_002',
      type: 'billing',
      isDefault: false,
      firstName: 'Jane',
      lastName: 'Smith',
      streetAddress: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      postalCode: '90210',
      country: 'US',
      phone: '+1 (555) 987-6543'
    },
    paymentMethod: 'PayPal',
    paymentStatus: 'paid'
  }
]
