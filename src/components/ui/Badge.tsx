import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
  size?: 'sm' | 'md' | 'lg'
  design?: 'default' | 'glass' | 'neo' | 'skeuo'
  dot?: boolean
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      design = 'default',
      dot = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'inline-flex items-center font-medium rounded-full transition-all duration-200'

    const variants = {
      default: {
        default: 'bg-gray-100 text-gray-800',
        glass:
          'bg-gray-100/20 backdrop-blur-sm border border-gray-200/30 text-gray-700',
        neo: 'bg-gray-100 text-gray-800 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-gray-100 to-gray-200 text-gray-800 shadow-sm border border-gray-200',
      },
      secondary: {
        default: 'bg-blue-100 text-blue-800',
        glass:
          'bg-blue-100/20 backdrop-blur-sm border border-blue-200/30 text-blue-700',
        neo: 'bg-blue-100 text-blue-800 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-blue-100 to-blue-200 text-blue-800 shadow-sm border border-blue-200',
      },
      success: {
        default: 'bg-green-100 text-green-800',
        glass:
          'bg-green-100/20 backdrop-blur-sm border border-green-200/30 text-green-700',
        neo: 'bg-green-100 text-green-800 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-green-100 to-green-200 text-green-800 shadow-sm border border-green-200',
      },
      warning: {
        default: 'bg-yellow-100 text-yellow-800',
        glass:
          'bg-yellow-100/20 backdrop-blur-sm border border-yellow-200/30 text-yellow-700',
        neo: 'bg-yellow-100 text-yellow-800 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-yellow-100 to-yellow-200 text-yellow-800 shadow-sm border border-yellow-200',
      },
      error: {
        default: 'bg-red-100 text-red-800',
        glass:
          'bg-red-100/20 backdrop-blur-sm border border-red-200/30 text-red-700',
        neo: 'bg-red-100 text-red-800 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-red-100 to-red-200 text-red-800 shadow-sm border border-red-200',
      },
      info: {
        default: 'bg-cyan-100 text-cyan-800',
        glass:
          'bg-cyan-100/20 backdrop-blur-sm border border-cyan-200/30 text-cyan-700',
        neo: 'bg-cyan-100 text-cyan-800 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-cyan-100 to-cyan-200 text-cyan-800 shadow-sm border border-cyan-200',
      },
    }

    const sizes = {
      sm: dot ? 'h-2 w-2' : 'px-2 py-0.5 text-xs',
      md: dot ? 'h-2.5 w-2.5' : 'px-2.5 py-1 text-sm',
      lg: dot ? 'h-3 w-3' : 'px-3 py-1.5 text-sm',
    }

    const dotColors = {
      default: 'bg-gray-500',
      secondary: 'bg-blue-500',
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      error: 'bg-red-500',
      info: 'bg-cyan-500',
    }

    if (dot) {
      return (
        <span
          ref={ref}
          className={cn(
            'inline-block rounded-full',
            sizes[size],
            dotColors[variant],
            className
          )}
          {...props}
        />
      )
    }

    return (
      <span
        ref={ref}
        className={cn(
          baseClasses,
          variants[variant][design],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'
