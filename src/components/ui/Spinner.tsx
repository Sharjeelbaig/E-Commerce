import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'dots' | 'pulse' | 'bars' | 'ring'
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'white'
}

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  (
    {
      className,
      size = 'md',
      variant = 'default',
      color = 'primary',
      ...props
    },
    ref
  ) => {
    const sizes = {
      xs: 'h-3 w-3',
      sm: 'h-4 w-4',
      md: 'h-6 w-6',
      lg: 'h-8 w-8',
      xl: 'h-12 w-12',
    }

    const colors = {
      primary: 'text-primary-600',
      secondary: 'text-gray-600',
      success: 'text-green-600',
      warning: 'text-yellow-600',
      error: 'text-red-600',
      white: 'text-white',
    }

    const renderSpinner = () => {
      switch (variant) {
        case 'dots':
          return (
            <div className="flex space-x-1">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className={cn(
                    'rounded-full bg-current animate-pulse',
                    {
                      xs: 'h-1 w-1',
                      sm: 'h-1.5 w-1.5',
                      md: 'h-2 w-2',
                      lg: 'h-2.5 w-2.5',
                      xl: 'h-3 w-3',
                    }[size]
                  )}
                  style={{
                    animationDelay: `${i * 0.15}s`,
                    animationDuration: '0.9s',
                  }}
                />
              ))}
            </div>
          )

        case 'pulse':
          return (
            <div
              className={cn(
                'rounded-full bg-current animate-ping',
                sizes[size]
              )}
            />
          )

        case 'bars':
          return (
            <div className="flex items-end space-x-0.5">
              {[0, 1, 2, 3].map(i => (
                <div
                  key={i}
                  className={cn(
                    'bg-current animate-pulse',
                    {
                      xs: 'w-0.5 h-2',
                      sm: 'w-0.5 h-3',
                      md: 'w-1 h-4',
                      lg: 'w-1 h-5',
                      xl: 'w-1.5 h-6',
                    }[size]
                  )}
                  style={{
                    animationDelay: `${i * 0.15}s`,
                    animationDuration: '1.2s',
                  }}
                />
              ))}
            </div>
          )

        case 'ring':
          return (
            <div
              className={cn(
                'animate-spin rounded-full border-2 border-current border-t-transparent',
                sizes[size]
              )}
            />
          )

        default:
          return (
            <svg
              className={cn('animate-spin', sizes[size])}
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
          )
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center',
          colors[color],
          className
        )}
        {...props}
      >
        {renderSpinner()}
      </div>
    )
  }
)

Spinner.displayName = 'Spinner'
