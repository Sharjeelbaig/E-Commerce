import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded'
  animation?: 'pulse' | 'wave' | 'none'
  width?: string | number
  height?: string | number
  lines?: number
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className,
      variant = 'text',
      animation = 'pulse',
      width,
      height,
      lines = 1,
      style,
      ...props
    },
    ref
  ) => {
    const variants = {
      text: 'h-4 rounded',
      circular: 'rounded-full',
      rectangular: '',
      rounded: 'rounded-md',
    }

    const animations = {
      pulse: 'animate-pulse',
      wave: 'animate-[wave_1.6s_ease-in-out_infinite]',
      none: '',
    }

    const baseClasses = 'bg-gray-200'

    const skeletonStyle = {
      width: width,
      height: height,
      ...style,
    }

    if (variant === 'text' && lines > 1) {
      return (
        <div className={cn('space-y-3', className)} ref={ref} {...props}>
          {Array.from({ length: lines }).map((_, index) => (
            <div
              key={index}
              className={cn(
                baseClasses,
                variants[variant],
                animations[animation],
                index === lines - 1 && 'w-3/4' // Last line is shorter
              )}
              style={{
                height: height || undefined,
                width:
                  index === lines - 1 && !width ? '75%' : width || undefined,
              }}
            />
          ))}
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(
          baseClasses,
          variants[variant],
          animations[animation],
          className
        )}
        style={skeletonStyle}
        {...props}
      />
    )
  }
)

Skeleton.displayName = 'Skeleton'

// Predefined skeleton patterns
export const SkeletonCard = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('p-6 border border-gray-200 rounded-lg space-y-4', className)}
    {...props}
  >
    <div className="flex items-center space-x-4">
      <Skeleton variant="circular" width={40} height={40} />
      <div className="space-y-2 flex-1">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
    <Skeleton variant="rectangular" height={200} className="rounded" />
    <Skeleton variant="text" lines={3} />
  </div>
))

SkeletonCard.displayName = 'SkeletonCard'

export const SkeletonText = forwardRef<
  HTMLDivElement,
  { lines?: number; className?: string }
>(({ lines = 3, className, ...props }, ref) => (
  <div ref={ref} className={cn('space-y-2', className)} {...props}>
    <Skeleton variant="text" lines={lines} />
  </div>
))

SkeletonText.displayName = 'SkeletonText'
