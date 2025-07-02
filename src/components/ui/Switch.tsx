import { InputHTMLAttributes, forwardRef, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode
  description?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'glass' | 'neo' | 'skeuo'
  color?: 'primary' | 'success' | 'warning' | 'error'
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      className,
      label,
      description,
      size = 'md',
      variant = 'default',
      color = 'primary',
      disabled,
      checked,
      onChange,
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: {
        container: 'h-5 w-9',
        thumb: 'h-4 w-4',
        translate: 'translate-x-4',
        label: 'text-sm',
        description: 'text-xs',
      },
      md: {
        container: 'h-6 w-11',
        thumb: 'h-5 w-5',
        translate: 'translate-x-5',
        label: 'text-sm',
        description: 'text-sm',
      },
      lg: {
        container: 'h-7 w-13',
        thumb: 'h-6 w-6',
        translate: 'translate-x-6',
        label: 'text-base',
        description: 'text-sm',
      },
    }

    const colors = {
      primary: 'bg-primary-600',
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      error: 'bg-red-500',
    }

    const variants = {
      default: {
        off: 'bg-gray-200',
        on: colors[color],
        thumb: 'bg-white shadow-lg',
      },
      glass: {
        off: 'bg-gray-200/20 backdrop-blur-sm border border-gray-300/30',
        on: `${colors[color]}/80 backdrop-blur-sm border border-white/30`,
        thumb: 'bg-white/90 backdrop-blur-sm shadow-lg',
      },
      neo: {
        off: 'bg-gray-200 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.15),inset_-2px_-2px_6px_rgba(255,255,255,0.7)]',
        on: `${colors[color]} shadow-[inset_2px_2px_6px_rgba(0,0,0,0.15),inset_-2px_-2px_6px_rgba(255,255,255,0.2)]`,
        thumb:
          'bg-gray-100 shadow-[2px_2px_6px_rgba(0,0,0,0.15),-2px_-2px_6px_rgba(255,255,255,0.7)]',
      },
      skeuo: {
        off: 'bg-gradient-to-b from-gray-300 to-gray-200 shadow-inner border border-gray-300',
        on: `bg-gradient-to-b from-${color}-400 to-${color}-600 shadow-inner border border-${color}-500`,
        thumb:
          'bg-gradient-to-b from-white to-gray-100 shadow-lg border border-gray-200',
      },
    }

    const currentVariant = variants[variant]
    const currentSize = sizes[size]

    return (
      <div className={cn('flex items-start', className)}>
        <div className="flex items-center h-5">
          <button
            type="button"
            role="switch"
            aria-checked={checked}
            disabled={disabled}
            onClick={() => onChange?.({ target: { checked: !checked } } as any)}
            className={cn(
              'relative inline-flex flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent',
              'transition-colors duration-200 ease-in-out',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              currentSize.container,
              checked ? currentVariant.on : currentVariant.off
            )}
          >
            <span className="sr-only">Toggle switch</span>
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              className={cn(
                'pointer-events-none inline-block rounded-full transform ring-0 transition ease-in-out duration-200',
                currentSize.thumb,
                currentVariant.thumb,
                checked ? currentSize.translate : 'translate-x-0'
              )}
            />
          </button>

          {/* Hidden input for form compatibility */}
          <input
            ref={ref}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            className="sr-only"
            {...props}
          />
        </div>

        {(label || description) && (
          <div className="ml-3 flex-1">
            {label && (
              <label
                className={cn(
                  'font-medium leading-5 cursor-pointer',
                  currentSize.label,
                  'text-gray-900',
                  disabled && 'opacity-50 cursor-not-allowed'
                )}
                onClick={() =>
                  !disabled &&
                  onChange?.({ target: { checked: !checked } } as any)
                }
              >
                {label}
              </label>
            )}
            {description && (
              <p
                className={cn(
                  'leading-5 mt-1',
                  currentSize.description,
                  'text-gray-500',
                  disabled && 'opacity-50'
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    )
  }
)

Switch.displayName = 'Switch'
