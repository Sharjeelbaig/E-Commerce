import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";
import { Button } from "@/components/ui/Button";
import { ProductGrid } from "@/components/others/ProductGrid";
import { categories } from "@/constants/mockData";
import {
  ShoppingBag,
  Home, 
  BaseballBat, 
  Zap, 
  Palette,
  ArrowRight,
  ChevronRight
} from "@/components/icons";

const categoryIcons: Record<string, any> = {
  'electronics': Zap,
  'clothing': ShoppingBag,
  'home': Home,
  'sports': BaseballBat,
};

export function EcommerceHomePage() {
  const navigate = useNavigate();
  const { allProducts, loadProducts } = useProductStore()

  useEffect(() => {
    if (allProducts.length === 0) {
      loadProducts()
    }
  }, [allProducts.length, loadProducts])

  const featuredProducts = allProducts.length > 0 ? allProducts.slice(0, 4) : [];
  const bestSellers = allProducts.length > 0 ? [...allProducts].sort((a, b) => b.rating - a.rating).slice(0, 4) : [];


  const handleProductClick = (productId: string) => {
    navigate(`/products/${productId}`);
  };

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/products?category=${categoryId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-white"
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-12 md:py-24">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[600px] h-[600px] bg-accent-50 rounded-full blur-3xl opacity-50" />
        
        <div className="container mx-auto px-4 relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                New Season Collection 2024
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 text-gray-900 leading-[1.1] font-display">
                Style That <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                  Speaks Volumes
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                Discover our curated collection of premium products designed for modern living. Quality meets elegance in every piece.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-10">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 py-7 text-lg shadow-xl shadow-primary-100 hover:shadow-primary-200 transition-all"
                  onClick={() => navigate('/products')}
                >
                  Shop Collection <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="rounded-full px-8 py-7 text-lg border-gray-200 hover:bg-gray-50 transition-all"
                  onClick={() => navigate('/products?sale=true')}
                >
                  View Offers
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-2xl font-bold text-gray-900">12k+</p>
                  <p className="text-sm text-gray-500 font-medium uppercase">Happy Clients</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">500+</p>
                  <p className="text-sm text-gray-500 font-medium uppercase">Premium Brands</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl skew-y-1 transition-transform hover:skew-y-0 duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070" 
                  alt="Hero" 
                  className="w-full h-[500px] object-cover scale-110 hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-primary-400 font-bold uppercase text-xs tracking-[0.2em] mb-2">Featured Brand</p>
                  <h3 className="text-3xl font-bold">Urban Essentials '24</h3>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-black text-gray-900 mb-4 font-display">
                Browse Categories
              </h2>
              <p className="text-gray-600 text-lg">
                Explore our wide range of products across different categories to find exactly what you need.
              </p>
            </div>
            <Button 
              variant="outline" 
              className="rounded-xl border-gray-200 hover:bg-white"
              onClick={() => navigate('/products')}
            >
              All Categories <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer relative"
                onClick={() => handleCategoryClick(category.id)}
              >
                <div className="h-80 rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 relative bg-white">
                  <div className="p-8 h-full flex flex-col justify-between">
                    <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center group-hover:bg-primary-600 transition-all duration-300 group-hover:scale-110">
                      {(() => {
                        const Icon = categoryIcons[category.id] || Palette;
                        return <Icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors" />;
                      })()}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 truncate group-hover:text-primary-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                        {category.description}
                      </p>
                      <div className="flex items-center text-sm font-bold text-primary-600 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                        Explore <ArrowRight className="ml-2 w-4 h-4" />
                      </div>
                    </div>
                  </div>
                  {/* Subtle background icon */}
                  <div className="absolute -bottom-4 -right-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                    {(() => {
                        const Icon = categoryIcons[category.id] || Palette;
                        return <Icon size={200} />;
                    })()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-16 px-4 border-l-4 border-l-primary-500">
            <div>
              <h2 className="text-4xl font-black text-gray-900 font-display uppercase tracking-tight">
                Featured <span className="text-primary-600">Trends</span>
              </h2>
              <p className="text-gray-500 mt-2">The most popular items this week</p>
            </div>
            <Button 
              variant="outline" 
              className="rounded-full px-8 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200"
              onClick={() => navigate('/products')}
            >
              See All
            </Button>
          </div>
          
          <ProductGrid
            products={featuredProducts}
            onProductClick={handleProductClick}
            gridCols={4}
          />
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-gray-900 rounded-[3rem] overflow-hidden relative shadow-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/40 to-black/60" />
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
              alt="Sale banner"
            />
            <div className="relative z-10 px-8 py-20 text-center max-w-4xl mx-auto">
              <span className="inline-block px-4 py-1 rounded-full bg-primary-600 text-white text-xs font-black tracking-[0.2em] mb-6 uppercase">
                Limited Time Offer
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase font-display leading-tight italic">
                Summer Sale <br /> Up to 50% Off
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                Upgrade your wardrobe with our premium selection at half the price. Only for a limited time!
              </p>
              <Button 
                size="lg" 
                className="rounded-full px-12 py-8 text-xl font-black shadow-2xl bg-white text-gray-900 hover:bg-gray-100 border-none"
                onClick={() => navigate('/products?sale=true')}
              >
                Get The Deal
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-neutral-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4 font-display">
              Best Sellers
            </h2>
            <div className="w-24 h-1.5 bg-primary-500 mx-auto rounded-full mb-6" />
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Consistently rated top marks by our community for quality, style, and value.
            </p>
          </div>
          
          <ProductGrid
            products={bestSellers.slice(0, 4)}
            onProductClick={handleProductClick}
            gridCols={4}
          />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/30 rounded-full blur-[100px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-100/30 rounded-full blur-[100px] -ml-48 -mb-48" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto bg-gray-900 rounded-[2.5rem] p-8 md:p-16 shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-1000">
              <ShoppingBag size={200} className="text-white" />
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <h2 className="text-3xl md:text-5xl font-black mb-6 text-white font-display leading-tight italic">
                Join our <span className="text-primary-500">exclusive</span> <br /> community
              </h2>
              <p className="text-gray-400 mb-10 text-lg max-w-lg leading-relaxed">
                Subscribe to our newsletter for exclusive deals, early access to new drops, and more.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder:text-gray-500 transition-all"
                />
                <Button 
                  size="lg" 
                  className="rounded-2xl px-10 font-bold shadow-lg shadow-primary-900/20"
                >
                  Join Us
                </Button>
              </div>
              <p className="text-gray-600 text-xs mt-6 uppercase tracking-widest font-bold">
                No spam, only excellence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
