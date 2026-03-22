import { motion } from "framer-motion";
import { Button } from "@components/ui/Button";
import { ProductGrid } from "@components/others/ProductGrid";
import { SearchBar } from "@components/others/SearchBar";
import { featuredProducts, categories, bestSellers, saleProducts } from "../constants/mockData";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, Home, Target, Zap, Palette } from "@/components/icons";

const categoryIcons: Record<string, any> = {
  'electronics': Zap,
  'clothing': ShoppingBag,
  'home': Home,
  'sports': Target,
};

export function EcommerceHomePage() {
  const navigate = useNavigate();

  const handleProductClick = (productId: string) => {
    navigate(`/products/${productId}`);
  };

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/products?category=${categoryId}`);
  };

  const handleSearchSubmit = (query: string) => {
    navigate(`/products?search=${query}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-neutral-50"
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing Products
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Shop the latest trends with unbeatable prices and fast shipping
            </p>
            
            <div className="max-w-2xl mx-auto mb-8">
              <SearchBar 
                onSearch={handleSearchSubmit}
                placeholder="Search for products..."
                className="max-w-xl mx-auto !text-red-500"
              />
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                onClick={() => navigate('/products')}
              >
                Shop Now
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="bg-white/10 hover:bg-white/20 border-white/20 text-white"
                onClick={() => navigate('/products?sale=true')}
              >
                View Deals
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
              Shop by Category
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="group cursor-pointer h-full"
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center h-48 flex flex-col justify-center group-hover:-translate-y-1">
                    <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                      {(() => {
                        const Icon = categoryIcons[category.id] || Palette;
                        return <Icon className="w-8 h-8 text-primary-600" />;
                      })()}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Featured Products
              </h2>
              <Button 
                variant="secondary"
                onClick={() => navigate('/products')}
              >
                View All
              </Button>
            </div>
            
            <ProductGrid
              products={featuredProducts}
              onProductClick={handleProductClick}
              gridCols={4}
            />
          </motion.div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-gray-900">
                Best Sellers
              </h2>
              <Button 
                variant="secondary"
                onClick={() => navigate('/products?sort=reviews')}
              >
                View All
              </Button>
            </div>
            
            <ProductGrid
              products={bestSellers.slice(0, 4)}
              onProductClick={handleProductClick}
              gridCols={4}
            />
          </motion.div>
        </div>
      </section>

      {/* Sale Products */}
      <section className="py-16 bg-accent-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Special Offers
              </h2>
              <p className="text-lg text-gray-600">
                Don't miss out on these amazing deals!
              </p>
            </div>
            
            <ProductGrid
              products={saleProducts.slice(0, 4)}
              onProductClick={handleProductClick}
              gridCols={4}
            />
            
            <div className="text-center mt-8">
              <Button 
                size="lg"
                onClick={() => navigate('/products?sale=true')}
              >
                View All Sale Items
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-4">
              Stay in the Loop
            </h2>
            <p className="text-gray-300 mb-8">
              Subscribe to our newsletter for exclusive deals and the latest product updates
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Button size="lg">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
