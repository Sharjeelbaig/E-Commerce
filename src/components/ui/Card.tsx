import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?:
    | 'default'
    | 'elevated'
    | 'default-glass'
    | 'elevated-glass'
    | 'default-neo'
    | 'elevated-neo'
    | 'default-skeuo'
    | 'elevated-skeuo'
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: 'bg-white rounded-xl shadow-sm border border-gray-200',
      elevated: 'bg-white rounded-xl shadow-lg border border-gray-200',
      'default-glass':
        'bg-white/20 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/30',
      'elevated-glass':
        'bg-white/20 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/30',
      'default-neo':
        'bg-gray-100 rounded-xl shadow-[inset_-4px_-4px_12px_rgba(255,255,255,0.7),inset_4px_4px_12px_rgba(0,0,0,0.15)] border border-gray-200',
      'elevated-neo':
        'bg-gray-100 rounded-xl shadow-[inset_-6px_-6px_16px_rgba(255,255,255,0.7),inset_6px_6px_16px_rgba(0,0,0,0.15)] border border-gray-200',
      'default-skeuo':
        'bg-gradient-to-b from-white to-gray-50 rounded-xl shadow-lg border border-gray-200',
      'elevated-skeuo':
        'bg-gradient-to-b from-white to-gray-100 rounded-xl shadow-xl border border-gray-300',
    }

    return (
      <div
        ref={ref}
        className={cn(variants[variant], 'p-6', className)}
        {...props}
      />
    )
  }
)

Card.displayName = 'Card'

export const CardHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('mb-4', className)} {...props} />
))

CardHeader.displayName = 'CardHeader'

export const CardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-lg font-semibold text-gray-900', className)}
    {...props}
  />
))

CardTitle.displayName = 'CardTitle'

export const CardContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('text-gray-600', className)} {...props} />
))

CardContent.displayName = 'CardContent'
