import { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react'
import { motion, MotionProps } from 'framer-motion'
import { cn } from '@/utils/cn'

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof MotionProps> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'ghost'
    | 'primary-glass'
    | 'secondary-glass'
    | 'outline-glass'
    | 'primary-neo'
    | 'secondary-neo'
    | 'outline-neo'
    | 'primary-skeuo'
    | 'secondary-skeuo'
    | 'outline-skeuo'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children?: ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary:
        'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
      secondary:
        'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
      outline:
        'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-primary-500',
      ghost:
        'text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-500',
      'primary-glass':
        'bg-primary-600/20 backdrop-blur-sm border border-primary-300/30 text-primary-700 hover:bg-primary-600/30 focus:ring-primary-500',
      'secondary-glass':
        'bg-gray-200/20 backdrop-blur-sm border border-gray-300/30 text-gray-700 hover:bg-gray-200/30 focus:ring-gray-500',
      'outline-glass':
        'backdrop-blur-sm border border-gray-300/50 bg-white/10 text-gray-700 hover:bg-white/20 focus:ring-primary-500',
      'primary-neo':
        'bg-gray-100 text-primary-600 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)] hover:shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)] focus:ring-primary-500',
      'secondary-neo':
        'bg-gray-100 text-gray-700 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)] hover:shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)] focus:ring-gray-500',
      'outline-neo':
        'bg-gray-100 border border-gray-300 text-gray-700 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)] hover:shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)] focus:ring-primary-500',
      'primary-skeuo':
        'bg-gradient-to-b from-primary-500 to-primary-700 text-white shadow-lg border border-primary-400 hover:from-primary-600 hover:to-primary-800 focus:ring-primary-500',
      'secondary-skeuo':
        'bg-gradient-to-b from-gray-100 to-gray-300 text-gray-800 shadow-lg border border-gray-200 hover:from-gray-200 hover:to-gray-400 focus:ring-gray-500',
      'outline-skeuo':
        'bg-gradient-to-b from-white to-gray-50 border border-gray-300 text-gray-700 shadow-lg hover:from-gray-50 hover:to-gray-100 focus:ring-primary-500',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    }

    // Check if className contains color overrides
    const hasTextColorOverride = className?.includes('text-')
    const hasBgColorOverride = className?.includes('bg-')
    const hasHoverOverride = className?.includes('hover:')

    // If className has overrides, use a more permissive approach
    const baseVariantClasses = variants[variant]
    let finalVariantClasses = baseVariantClasses

    if (hasTextColorOverride || hasBgColorOverride || hasHoverOverride) {
      // Remove conflicting classes from variant when user provides overrides
      const variantParts = baseVariantClasses.split(' ')
      const filteredVariant = variantParts
        .filter(part => {
          if (hasTextColorOverride && part.startsWith('text-')) return false
          if (hasBgColorOverride && part.startsWith('bg-')) return false
          if (hasHoverOverride && part.startsWith('hover:')) return false
          return true
        })
        .join(' ')
      finalVariantClasses = filteredVariant
    }

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(baseClasses, sizes[size], finalVariantClasses, className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
