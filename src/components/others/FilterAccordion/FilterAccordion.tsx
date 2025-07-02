import React from 'react'
import { Accordion } from '../../ui/Accordion'
import { Checkbox } from '../../ui/Checkbox'
import { Button } from '../../ui/Button'
import { useProductFilters } from '../../../hooks/useProductFilters'
import { categories } from '../../../constants/mockData'
import { cn } from '../../../utils/cn'

interface FilterAccordionProps {
  className?: string
}

const RatingFilter: React.FC<{ currentRating: number; onRatingChange: (rating: number) => void }> = ({
  currentRating,
  onRatingChange
}) => {
  const ratings = [5, 4, 3, 2, 1]

  return (
    <div className="space-y-2">
      {ratings.map((rating) => (
        <label key={rating} className="flex items-center gap-3 cursor-pointer">
          <input
            type="radio"
            name="rating"
            checked={currentRating === rating}
            onChange={() => onRatingChange(rating)}
            className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
          />
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  'text-sm',
                  i < rating ? 'text-yellow-400' : 'text-gray-300'
                )}
              >
                ★
              </span>
            ))}
            <span className="text-sm text-gray-600 ml-1">& up</span>
          </div>
        </label>
      ))}
    </div>
  )
}

const PriceRangeFilter: React.FC<{
  priceRange: [number, number]
  onPriceRangeChange: (min: number, max: number) => void
}> = ({ priceRange, onPriceRangeChange }) => {
  const [min, max] = priceRange

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0
    onPriceRangeChange(value, max)
  }

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 5000
    onPriceRangeChange(min, value)
  }

  const priceRanges = [
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $250', min: 100, max: 250 },
    { label: '$250 - $500', min: 250, max: 500 },
    { label: '$500+', min: 500, max: 5000 }
  ]

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {priceRanges.map((range) => (
          <label key={range.label} className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="priceRange"
              checked={min === range.min && max === range.max}
              onChange={() => onPriceRangeChange(range.min, range.max)}
              className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">{range.label}</span>
          </label>
        ))}
      </div>
      
      <div className="border-t pt-4">
        <p className="text-sm font-medium text-gray-700 mb-3">Custom Range</p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={min}
            onChange={handleMinChange}
            placeholder="Min"
            className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <span className="text-gray-500">to</span>
          <input
            type="number"
            value={max}
            onChange={handleMaxChange}
            placeholder="Max"
            className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>
    </div>
  )
}

export const FilterAccordion: React.FC<FilterAccordionProps> = ({ className }) => {
  const {
    filters,
    toggleCategory,
    updatePriceRange,
    setMinRating,
    toggleInStockOnly,
    resetFilters,
    activeFilterCount
  } = useProductFilters()

  const accordionItems = [
    {
      trigger: 'Categories',
      content: (
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category.id}>
              <label className="flex items-center gap-3 cursor-pointer">
                <Checkbox
                  checked={filters.categories.includes(category.id)}
                  onChange={() => toggleCategory(category.id)}
                />
                <span className="text-sm text-gray-700">{category.name}</span>
              </label>
              
              {category.subcategories && category.subcategories.length > 0 && (
                <div className="ml-6 mt-2 space-y-2">
                  {category.subcategories.map((sub) => (
                    <label key={sub.id} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={filters.categories.includes(sub.id)}
                        onChange={() => toggleCategory(sub.id)}
                      />
                      <span className="text-sm text-gray-600">{sub.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )
    },
    {
      trigger: 'Price Range',
      content: (
        <PriceRangeFilter
          priceRange={filters.priceRange}
          onPriceRangeChange={updatePriceRange}
        />
      )
    },
    {
      trigger: 'Customer Rating',
      content: (
        <RatingFilter
          currentRating={filters.rating}
          onRatingChange={setMinRating}
        />
      )
    },
    {
      trigger: 'Availability',
      content: (
        <div>
          <label className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={filters.inStock}
              onChange={toggleInStockOnly}
            />
            <span className="text-sm text-gray-700">In Stock Only</span>
          </label>
        </div>
      )
    }
  ]

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        {activeFilterCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={resetFilters}
            className="text-xs"
          >
            Clear All ({activeFilterCount})
          </Button>
        )}
      </div>

      <Accordion
        items={accordionItems.map((item) => ({
          title: item.trigger,
          children: item.content,
          defaultOpen: true
        }))}
        allowMultiple={true}
        defaultOpenItems={[0, 1, 2, 3]}
        className="w-full"
      />
    </div>
  )
}
