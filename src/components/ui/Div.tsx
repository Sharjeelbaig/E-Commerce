import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface DivProps extends HTMLAttributes<HTMLDivElement> {
  variant?:
    | 'default'
    | 'container'
    | 'section'
    | 'card'
    | 'panel'
    | 'hero'
    | 'sidebar'
    | 'glass'
    | 'neo'
    | 'skeuo'
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
}

export const Div = forwardRef<HTMLDivElement, DivProps>(
  (
    {
      className,
      variant = 'default',
      size = 'full',
      padding = 'none',
      rounded = 'none',
      shadow = 'none',
      ...props
    },
    ref
  ) => {
    const variants = {
      default: 'bg-white',
      container: 'bg-white max-w-7xl mx-auto',
      section: 'bg-gray-50',
      card: 'bg-white border border-gray-200',
      panel: 'bg-gray-100 border border-gray-300',
      hero: 'bg-gradient-to-br from-primary-600 to-primary-800 text-white',
      sidebar: 'bg-gray-900 text-white',
      glass: 'bg-white/20 backdrop-blur-sm border border-gray-200/30',
      neo: 'bg-gray-100 shadow-[inset_-4px_-4px_12px_rgba(255,255,255,0.7),inset_4px_4px_12px_rgba(0,0,0,0.15)] border border-gray-200',
      skeuo: 'bg-gradient-to-b from-white to-gray-50 border border-gray-200',
    }

    const sizes = {
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
      xl: 'max-w-xl',
      full: 'w-full',
    }

    const paddings = {
      none: '',
      sm: 'p-2',
      md: 'p-4',
      lg: 'p-6',
      xl: 'p-8',
    }

    const roundeds = {
      none: '',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    }

    const shadows = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
    }

    // Check if className contains overrides
    const hasBgColorOverride = className?.includes('bg-')
    const hasTextColorOverride = className?.includes('text-')
    const hasPaddingOverride =
      className?.includes('p-') ||
      className?.includes('px-') ||
      className?.includes('py-')
    const hasRoundedOverride = className?.includes('rounded')
    const hasShadowOverride = className?.includes('shadow')
    const hasSizeOverride =
      className?.includes('w-') || className?.includes('max-w-')

    // Filter out conflicting classes when user provides overrides
    const baseVariantClasses = variants[variant]
    let finalVariantClasses = baseVariantClasses

    if (hasBgColorOverride || hasTextColorOverride) {
      const variantParts = baseVariantClasses.split(' ')
      const filteredVariant = variantParts
        .filter(part => {
          if (hasBgColorOverride && part.startsWith('bg-')) return false
          if (hasTextColorOverride && part.startsWith('text-')) return false
          return true
        })
        .join(' ')
      finalVariantClasses = filteredVariant
    }

    return (
      <div
        ref={ref}
        className={cn(
          finalVariantClasses,
          !hasSizeOverride && sizes[size],
          !hasPaddingOverride && paddings[padding],
          !hasRoundedOverride && roundeds[rounded],
          !hasShadowOverride && shadows[shadow],
          className
        )}
        {...props}
      />
    )
  }
)

Div.displayName = 'Div'
