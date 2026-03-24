import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Home, Palette, Target, ShoppingBag, User, Heart, LogOut } from '@/components/icons'
import { Button } from '@/components/ui/Button'
import { SearchBar } from '@/components/others/SearchBar'
import { useCartStore } from '@/store/useCartStore'
import { useAuthStore } from '@/store/useAuthStore'
import { useWishlistStore } from '@/store/useWishlistStore'
import { Dropdown } from '@/components/ui/Dropdown'
import { Avatar } from '@/components/ui/Avatar'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  
  const { getItemCount, toggleCart } = useCartStore()
  const { isAuthenticated, user } = useAuthStore()
  const { getItemCount: getWishlistCount } = useWishlistStore()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Products', href: '/products', icon: Palette },
    { name: 'Orders', href: '/orders', icon: Target },
  ]

  const isActive = (path: string) => location.pathname === path

  const handleSearch = (query: string) => {
    navigate(`/products?search=${query}`)
  }

  const handleLogin = () => {
    navigate('/auth')
  }

  const cartItemCount = getItemCount()
  const wishlistItemCount = getWishlistCount()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-white w-5 h-5" />
            </div>
            <span className="font-semibold text-gray-900 hidden sm:block">ECommerce</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-8">
            <SearchBar 
              onSearch={handleSearch}
              placeholder="Search products..."
              showSuggestions={true}
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map(item => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-3">
            {/* Wishlist */}
            <button
              onClick={() => navigate('/wishlist')}
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors rounded-lg hover:bg-gray-50"
              title="Wishlist"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlistItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                  {wishlistItemCount > 9 ? '9+' : wishlistItemCount}
                </span>
              )}
            </button>

            {/* Shopping Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors rounded-lg hover:bg-gray-50"
              title="Shopping Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5M7 13v6a2 2 0 002 2h6a2 2 0 002-2v-6" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                  {cartItemCount > 9 ? '9+' : cartItemCount}
                </span>
              )}
            </button>

            {/* User Account */}
            {isAuthenticated ? (
              <Dropdown
                placement="bottom-end"
                variant="glass"
                trigger={
                  <button className="flex items-center space-x-2 group">
                    <Avatar 
                      size="sm" 
                      design="glass"
                      fallback={<User className="w-4 h-4 text-primary-600" />}
                    />
                    <span className="hidden lg:block font-medium text-gray-700 group-hover:text-primary-600 transition-colors">
                      {user?.firstName}
                    </span>
                  </button>
                }
                items={[
                  {
                    id: 'profile-header',
                    label: (
                      <div className="flex flex-col py-1">
                        <span className="font-semibold text-gray-900">{user?.firstName} {user?.lastName}</span>
                        <span className="text-xs text-gray-500 truncate">{user?.email}</span>
                      </div>
                    ),
                    disabled: true,
                  },
                  {
                    id: 'profile',
                    label: 'My Profile',
                    icon: <User size={16} />,
                    onClick: () => navigate('/profile'),
                  },
                  {
                    id: 'orders',
                    label: 'Order History',
                    icon: <Target size={16} />,
                    onClick: () => navigate('/orders'),
                  },
                  {
                    id: 'wishlist',
                    label: 'My Wishlist',
                    icon: <Heart size={16} />,
                    onClick: () => navigate('/wishlist'),
                  },
                  {
                    id: 'logout',
                    label: 'Sign Out',
                    icon: <LogOut size={16} />,
                    danger: true,
                    onClick: () => {
                      useAuthStore.getState().logout()
                      navigate('/')
                    },
                  },
                ]}
              />
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={handleLogin}
                className="font-medium rounded-full px-6"
              >
                Sign In
              </Button>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden px-4 pb-3 border-t border-gray-100">
          <SearchBar 
            onSearch={handleSearch}
            placeholder="Search products..."
            showSuggestions={true}
          />
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 py-3"
          >
            <nav className="space-y-2">
              {navigation.map(item => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  )
}
