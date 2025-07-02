import { HTMLAttributes, forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  design?: 'default' | 'glass' | 'neo' | 'skeuo'
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  label?: string
  animated?: boolean
  striped?: boolean
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value,
      max = 100,
      variant = 'default',
      design = 'default',
      size = 'md',
      showLabel = false,
      label,
      animated = false,
      striped = false,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    const containerVariants = {
      default: 'bg-gray-200',
      glass: 'bg-gray-200/20 backdrop-blur-sm border border-gray-300/30',
      neo: 'bg-gray-200 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.15),inset_-2px_-2px_6px_rgba(255,255,255,0.7)]',
      skeuo:
        'bg-gradient-to-b from-gray-300 to-gray-200 shadow-inner border border-gray-300',
    }

    const barVariants = {
      default: {
        default: 'bg-primary-600',
        success: 'bg-green-500',
        warning: 'bg-yellow-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
      },
      glass: {
        default: 'bg-primary-600/80 backdrop-blur-sm',
        success: 'bg-green-500/80 backdrop-blur-sm',
        warning: 'bg-yellow-500/80 backdrop-blur-sm',
        error: 'bg-red-500/80 backdrop-blur-sm',
        info: 'bg-blue-500/80 backdrop-blur-sm',
      },
      neo: {
        default: 'bg-primary-600',
        success: 'bg-green-500',
        warning: 'bg-yellow-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
      },
      skeuo: {
        default: 'bg-gradient-to-b from-primary-500 to-primary-700 shadow-sm',
        success: 'bg-gradient-to-b from-green-400 to-green-600 shadow-sm',
        warning: 'bg-gradient-to-b from-yellow-400 to-yellow-600 shadow-sm',
        error: 'bg-gradient-to-b from-red-400 to-red-600 shadow-sm',
        info: 'bg-gradient-to-b from-blue-400 to-blue-600 shadow-sm',
      },
    }

    const sizes = {
      sm: 'h-1',
      md: 'h-2',
      lg: 'h-3',
    }

    const stripePattern = striped
      ? 'bg-[length:1rem_1rem] bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)]'
      : ''
    const animationClass = animated ? 'animate-pulse' : ''

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        {/* Label */}
        {(showLabel || label) && (
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              {label || `Progress`}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(percentage)}%
            </span>
          </div>
        )}

        {/* Progress Bar Container */}
        <div
          className={cn(
            'relative w-full rounded-full overflow-hidden',
            sizes[size],
            containerVariants[design]
          )}
        >
          {/* Progress Bar */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={cn(
              'h-full rounded-full transition-all duration-300',
              barVariants[design][variant],
              stripePattern,
              animationClass
            )}
          />

          {/* Animated stripes */}
          {striped && animated && (
            <div
              className="absolute inset-0 h-full rounded-full animate-[stripe_1s_linear_infinite]"
              style={{
                width: `${percentage}%`,
                background:
                  'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)',
                backgroundSize: '1rem 1rem',
              }}
            />
          )}
        </div>
      </div>
    )
  }
)

Progress.displayName = 'Progress'
