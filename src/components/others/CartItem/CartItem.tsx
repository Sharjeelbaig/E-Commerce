import React from 'react'
import { Trash2, Plus, Minus } from '@/components/icons'
import { useProductStore } from '@/store/useProductStore'
import type { CartItem as CartItemType } from '@/types/ecommerce'
import { cn } from '@/utils/cn'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
  className?: string
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
  className
}) => {
  const { getProductById } = useProductStore()
  const product = getProductById(item.productId)

  if (!product) {
    return null
  }

  const currentPrice = product.salePrice || product.price
  const totalPrice = currentPrice * item.quantity

  return (
    <div className={cn('flex gap-4 p-4 border-b border-gray-100 last:border-0', className)}>
      {/* Product Image */}
      <div className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-gray-900 text-sm line-clamp-2">
            {product.name}
          </h3>
          <button
            onClick={onRemove}
            className="p-1 text-gray-400 hover:text-red-500 transition-colors ml-2"
            title="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Variants */}
        {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
          <div className="mb-2">
            {Object.entries(item.selectedVariants).map(([key, value]) => (
              <span key={key} className="text-xs text-gray-500 mr-2">
                {key}: {value}
              </span>
            ))}
          </div>
        )}

        {/* Price and Quantity */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => onUpdateQuantity(Math.max(1, item.quantity - 1))}
                className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
                disabled={item.quantity <= 1}
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                {item.quantity}
              </span>
              <button
                onClick={() => onUpdateQuantity(item.quantity + 1)}
                className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
                disabled={product.stockCount ? item.quantity >= product.stockCount : false}
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="text-right">
            <div className="font-semibold text-gray-900">
              ${totalPrice.toFixed(2)}
            </div>
            {product.salePrice && (
              <div className="text-xs text-gray-500">
                ${currentPrice.toFixed(2)} each
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
