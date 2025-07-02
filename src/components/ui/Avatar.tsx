import { HTMLAttributes, forwardRef, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  variant?: 'circle' | 'square' | 'rounded'
  design?: 'default' | 'glass' | 'neo' | 'skeuo'
  fallback?: ReactNode
  status?: 'online' | 'offline' | 'away' | 'busy'
  statusPosition?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left'
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      className,
      src,
      alt,
      size = 'md',
      variant = 'circle',
      design = 'default',
      fallback,
      status,
      statusPosition = 'bottom-right',
      ...props
    },
    ref
  ) => {
    const sizes = {
      xs: 'h-6 w-6 text-xs',
      sm: 'h-8 w-8 text-sm',
      md: 'h-10 w-10 text-base',
      lg: 'h-12 w-12 text-lg',
      xl: 'h-16 w-16 text-xl',
      '2xl': 'h-20 w-20 text-2xl',
    }

    const variants = {
      circle: 'rounded-full',
      square: 'rounded-none',
      rounded: 'rounded-lg',
    }

    const designs = {
      default: 'bg-gray-100 border border-gray-200',
      glass: 'bg-gray-100/20 backdrop-blur-sm border border-gray-200/30',
      neo: 'bg-gray-100 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)] border border-gray-200',
      skeuo:
        'bg-gradient-to-b from-gray-50 to-gray-100 shadow-lg border border-gray-200',
    }

    const statusColors = {
      online: 'bg-green-400',
      offline: 'bg-gray-400',
      away: 'bg-yellow-400',
      busy: 'bg-red-400',
    }

    const statusPositions = {
      'top-right': 'top-0 right-0',
      'bottom-right': 'bottom-0 right-0',
      'top-left': 'top-0 left-0',
      'bottom-left': 'bottom-0 left-0',
    }

    const renderFallback = () => {
      if (fallback) return fallback

      if (alt) {
        const initials = alt
          .split(' ')
          .map(word => word[0])
          .join('')
          .toUpperCase()
          .slice(0, 2)
        return <span className="font-medium text-gray-600">{initials}</span>
      }

      return (
        <svg
          className="h-full w-full text-gray-400"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center overflow-hidden',
          sizes[size],
          variants[variant],
          designs[design],
          className
        )}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            onError={e => {
              ;(e.target as HTMLImageElement).style.display = 'none'
            }}
          />
        ) : (
          renderFallback()
        )}

        {/* Status indicator */}
        {status && (
          <span
            className={cn(
              'absolute block h-2.5 w-2.5 rounded-full ring-2 ring-white',
              statusColors[status],
              statusPositions[statusPosition]
            )}
          />
        )}
      </div>
    )
  }
)

Avatar.displayName = 'Avatar'
