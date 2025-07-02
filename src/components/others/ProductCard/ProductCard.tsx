import React from 'react'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { Badge } from '../../ui/Badge'
import { useCartOperations } from '../../../hooks/useCartOperations'
import { useWishlistStore } from '../../../store/useWishlistStore'
import type { Product } from '../../../types/ecommerce'
import { cn } from '../../../utils/cn'

interface ProductCardProps {
  product: Product
  showQuickView?: boolean
  showAddToCart?: boolean
  showWishlist?: boolean
  onProductClick?: (productId: string) => void
  onQuickView?: (productId: string) => void
  className?: string
}

const RatingStars: React.FC<{ rating: number; className?: string }> = ({ rating, className }) => {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      className={cn(
        'text-sm',
        i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300',
        className
      )}
    >
      ★
    </span>
  ))
  return <div className="flex items-center gap-0.5">{stars}</div>
}

const PriceDisplay: React.FC<{ price: number; salePrice?: number }> = ({ price, salePrice }) => {
  if (salePrice && salePrice < price) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold text-primary-600">${salePrice}</span>
        <span className="text-sm text-gray-500 line-through">${price}</span>
      </div>
    )
  }
  return <span className="text-lg font-bold text-gray-900">${price}</span>
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showQuickView = true,
  showAddToCart = true,
  showWishlist = true,
  onProductClick,
  onQuickView,
  className
}) => {
  const { addToCart } = useCartOperations()
  const { toggleItem, isInWishlist } = useWishlistStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      addToCart(product)
    } catch (error) {
      console.error('Failed to add to cart:', error)
    }
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleItem(product.id)
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation()
    onQuickView?.(product.id)
  }

  const handleCardClick = () => {
    onProductClick?.(product.id)
  }

  const hasDiscount = product.salePrice && product.salePrice < product.price
  const discountPercentage = hasDiscount && product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0

  return (
    <Card
      className={cn(
        'group relative overflow-hidden transition-all duration-300 hover:shadow-lg cursor-pointer',
        className
      )}
      onClick={handleCardClick}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {hasDiscount && (
            <Badge variant="error" className="text-xs">
              -{discountPercentage}%
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="secondary" className="text-xs">
              Out of Stock
            </Badge>
          )}
          {product.tags.includes('new') && (
            <Badge variant="default" className="text-xs bg-secondary-500">
              New
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        {showWishlist && (
          <button
            onClick={handleWishlistToggle}
            className={cn(
              'absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:scale-110',
              isInWishlist(product.id) ? 'text-red-500' : 'text-gray-600'
            )}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </button>
        )}

        {/* Quick View Button */}
        {showQuickView && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleQuickView}
              className="bg-white/90 backdrop-blur-sm text-gray-900 hover:bg-white"
            >
              Quick View
            </Button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate group-hover:text-primary-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
              {product.description}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <RatingStars rating={product.rating} />
          <span className="text-sm text-gray-500">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <PriceDisplay price={product.price} salePrice={product.salePrice} />
          {product.stockCount && product.stockCount < 10 && (
            <span className="text-xs text-orange-600 font-medium">
              Only {product.stockCount} left
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        {showAddToCart && (
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full"
            size="sm"
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        )}
      </div>
    </Card>
  )
}
