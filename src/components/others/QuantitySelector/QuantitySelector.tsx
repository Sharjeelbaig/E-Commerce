import React from 'react'
import { Button } from '../../ui/Button'
import { cn } from '../../../utils/cn'

interface QuantitySelectorProps {
  quantity: number
  onChange: (quantity: number) => void
  min?: number
  max?: number
  disabled?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  className,
  size = 'md'
}) => {
  const handleDecrease = () => {
    if (quantity > min) {
      onChange(quantity - 1)
    }
  }

  const handleIncrease = () => {
    if (quantity < max) {
      onChange(quantity + 1)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0
    if (value >= min && value <= max) {
      onChange(value)
    }
  }

  const sizeClasses = {
    sm: {
      button: 'h-6 w-6 text-xs',
      input: 'h-6 w-12 text-xs'
    },
    md: {
      button: 'h-8 w-8 text-sm',
      input: 'h-8 w-16 text-sm'
    },
    lg: {
      button: 'h-10 w-10 text-base',
      input: 'h-10 w-20 text-base'
    }
  }

  return (
    <div className={cn('flex items-center', className)}>
      <Button
        variant="secondary"
        size="sm"
        onClick={handleDecrease}
        disabled={disabled || quantity <= min}
        className={cn(
          'rounded-r-none border-r-0 px-0 flex items-center justify-center',
          sizeClasses[size].button
        )}
      >
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      </Button>
      
      <input
        type="number"
        value={quantity}
        onChange={handleInputChange}
        disabled={disabled}
        min={min}
        max={max}
        className={cn(
          'border border-gray-300 text-center font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed',
          sizeClasses[size].input
        )}
      />
      
      <Button
        variant="secondary"
        size="sm"
        onClick={handleIncrease}
        disabled={disabled || quantity >= max}
        className={cn(
          'rounded-l-none border-l-0 px-0 flex items-center justify-center',
          sizeClasses[size].button
        )}
      >
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
        </svg>
      </Button>
    </div>
  )
}
