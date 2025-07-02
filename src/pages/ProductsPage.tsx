import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, useParams } from "react-router-dom";
import { Button } from "@components/ui/Button";
import { ProductGrid } from "@components/others/ProductGrid";
import { SearchBar } from "@components/others/SearchBar";
import { FilterAccordion } from "@components/others/FilterAccordion";
import { useProductFilters } from "../hooks/useProductFilters";
import { sortOptions } from "../store/useProductStore";

export function ProductsPage() {
  const [searchParams] = useSearchParams();
  const { category: categoryParam } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  
  const {
    products,
    isLoading,
    searchQuery,
    selectedCategory,
    sortBy,
    setSearchQuery,
    setCategory,
    setSortBy,
    activeFilterCount
  } = useProductFilters();

  // Handle URL parameters
  useEffect(() => {
    const category = categoryParam || searchParams.get('category');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort');

    if (category) setCategory(category);
    if (search) setSearchQuery(search);
    if (sort) setSortBy(sort);
  }, [categoryParam, searchParams, setCategory, setSearchQuery, setSortBy]);

  const handleProductClick = (productId: string) => {
    navigate(`/products/${productId}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Update URL
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('search', query);
    } else {
      params.delete('search');
    }
    navigate(`/products?${params.toString()}`, { replace: true });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-neutral-50"
    >
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {selectedCategory ? `${selectedCategory} Products` : 'All Products'}
          </h1>
          
          {/* Search and Sort Bar */}
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-lg">
              <SearchBar 
                onSearch={handleSearch}
                placeholder="Search products..."
              />
            </div>
            
            <div className="flex items-center gap-4">
              {/* Filter Toggle - Mobile */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </Button>
              
              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Sort by:
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={handleSortChange}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filters */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`
              lg:w-80 lg:flex-shrink-0
              ${showFilters ? 'block' : 'hidden lg:block'}
            `}
          >
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <FilterAccordion />
            </div>
          </motion.aside>

          {/* Main Content */}
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1"
          >
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                {isLoading ? 'Loading...' : `${products.length} products found`}
                {searchQuery && ` for "${searchQuery}"`}
              </p>
              
              {activeFilterCount > 0 && (
                <p className="text-sm text-primary-600">
                  {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} applied
                </p>
              )}
            </div>

            {/* Products Grid */}
            <ProductGrid
              products={products}
              isLoading={isLoading}
              onProductClick={handleProductClick}
              emptyMessage={
                searchQuery 
                  ? `No products found for "${searchQuery}"`
                  : "No products found"
              }
              gridCols={3}
            />
          </motion.main>
        </div>
      </div>
    </motion.div>
  )
}
