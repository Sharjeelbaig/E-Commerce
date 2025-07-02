import { motion } from "framer-motion"
import { useNavigate } from 'react-router-dom'
import { Button } from "@/components/ui/Button"
import { ProductGrid } from "@/components/others/ProductGrid"
import { useWishlistStore } from '@/store/useWishlistStore'
import { useAuthStore } from '@/store/useAuthStore'
import { Heart, ShoppingBag, ArrowLeft } from '@/components/icons'

export function WishlistPagePage() {
  const navigate = useNavigate()
  const { getWishlistProducts, clearWishlist, getItemCount } = useWishlistStore()
  const { isAuthenticated } = useAuthStore()
  
  const wishlistProducts = getWishlistProducts()
  const itemCount = getItemCount()

  const handleProductClick = (productId: string) => {
    navigate(`/products/${productId}`)
  }

  const handleContinueShopping = () => {
    navigate('/products')
  }

  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="min-h-screen bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Sign In Required</h1>
            <p className="text-gray-600 mb-8">
              Please sign in to view your wishlist
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => navigate('/auth')}>
                Sign In
              </Button>
              <Button variant="outline" onClick={handleContinueShopping}>
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gray-50"
    >
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-64 bg-white shadow-sm border-r p-6"
        >
          <div className="mb-6">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Heart className="w-6 h-6 mr-2 text-red-500" />
              My Wishlist
            </h1>
            <p className="text-gray-600 mt-1">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">Quick Actions</h3>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={handleContinueShopping}
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
                {wishlistProducts.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={clearWishlist}
                  >
                    Clear Wishlist
                  </Button>
                )}
              </div>
            </div>

            <div className="bg-primary-50 rounded-lg p-4">
              <h3 className="font-medium text-primary-900 mb-2">Did you know?</h3>
              <p className="text-sm text-primary-700">
                Items in your wishlist may go on sale. We'll notify you when prices drop!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 p-6"
        >
          {wishlistProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Heart className="w-24 h-24 text-gray-300 mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Your wishlist is empty
              </h2>
              <p className="text-gray-600 mb-8 max-w-md">
                Browse our products and add items to your wishlist to keep track of things you love
              </p>
              <Button onClick={handleContinueShopping} size="lg">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Start Shopping
              </Button>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Saved Items ({itemCount})
                </h2>
                <p className="text-gray-600">
                  Items you've saved for later
                </p>
              </div>

              <ProductGrid
                products={wishlistProducts}
                onProductClick={handleProductClick}
                gridCols={3}
                emptyMessage="No items in your wishlist"
              />
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
