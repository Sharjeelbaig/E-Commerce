import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, ArrowRight } from '@/components/icons'
import { Button } from '@/components/ui/Button'
import { CartItem } from '@/components/others/CartItem'
import { useCartStore } from '@/store/useCartStore'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
  className?: string
}

export const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  className
}) => {
  const navigate = useNavigate()
  const { 
    items, 
    getItemCount, 
    getSubtotal, 
    getTax, 
    getShipping, 
    getTotal,
    updateQuantity,
    removeItem,
    clearCart 
  } = useCartStore()
  
  const itemCount = getItemCount()
  const subtotal = getSubtotal()
  const tax = getTax()
  const shipping = getShipping()
  const total = getTotal()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  const handleContinueShopping = () => {
    onClose()
    navigate('/products')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className={cn(
              'fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col',
              className
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Shopping Cart ({itemCount})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Content */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Your cart is empty
                </h3>
                <p className="text-gray-500 mb-6">
                  Add some products to get started
                </p>
                <Button onClick={handleContinueShopping}>
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {items.map((item) => (
                    <CartItem
                      key={`${item.productId}-${JSON.stringify(item.variants)}`}
                      item={item}
                      onUpdateQuantity={(quantity) => updateQuantity(item.productId, quantity)}
                      onRemove={() => removeItem(item.productId)}
                    />
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t p-6 space-y-4">
                  {/* Summary */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    {shipping > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipping</span>
                        <span className="font-medium">${shipping.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold pt-2 border-t">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <Button
                      onClick={handleCheckout}
                      className="w-full"
                      size="lg"
                    >
                      Checkout
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                      onClick={handleContinueShopping}
                      variant="outline"
                      className="w-full"
                    >
                      Continue Shopping
                    </Button>
                    <button
                      onClick={clearCart}
                      className="w-full text-sm text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
