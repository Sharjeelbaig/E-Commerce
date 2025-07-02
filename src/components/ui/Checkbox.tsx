import { InputHTMLAttributes, forwardRef, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode
  description?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'glass' | 'neo' | 'skeuo'
  indeterminate?: boolean
  error?: boolean
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      label,
      description,
      size = 'md',
      variant = 'default',
      indeterminate = false,
      error = false,
      disabled,
      checked,
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: {
        checkbox: 'h-4 w-4',
        label: 'text-sm',
        description: 'text-xs',
      },
      md: {
        checkbox: 'h-5 w-5',
        label: 'text-sm',
        description: 'text-sm',
      },
      lg: {
        checkbox: 'h-6 w-6',
        label: 'text-base',
        description: 'text-sm',
      },
    }

    const variants = {
      default: {
        container: 'border-gray-300 text-primary-600 focus:ring-primary-500',
        error: 'border-red-300 text-red-600 focus:ring-red-500',
      },
      glass: {
        container:
          'border-gray-300/50 bg-white/20 backdrop-blur-sm text-primary-600 focus:ring-primary-500',
        error:
          'border-red-300/50 bg-red-50/20 backdrop-blur-sm text-red-600 focus:ring-red-500',
      },
      neo: {
        container:
          'border-gray-300 bg-gray-100 text-primary-600 focus:ring-primary-500 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        error:
          'border-red-300 bg-red-50 text-red-600 focus:ring-red-500 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
      },
      skeuo: {
        container:
          'border-gray-300 bg-gradient-to-b from-white to-gray-50 text-primary-600 focus:ring-primary-500 shadow-sm',
        error:
          'border-red-300 bg-gradient-to-b from-red-50 to-red-100 text-red-600 focus:ring-red-500 shadow-sm',
      },
    }

    const currentVariant = variants[variant]
    const currentSize = sizes[size]

    return (
      <div className={cn('flex items-start', className)}>
        <div className="flex items-center h-5">
          <div className="relative">
            <input
              ref={ref}
              type="checkbox"
              checked={checked}
              disabled={disabled}
              className={cn(
                'rounded border-2 transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-offset-2',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                currentSize.checkbox,
                error ? currentVariant.error : currentVariant.container
              )}
              {...props}
            />

            {/* Custom checkmark */}
            {(checked || indeterminate) && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                {indeterminate ? (
                  <svg
                    className={cn('text-current', currentSize.checkbox)}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className={cn('text-current', currentSize.checkbox)}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {(label || description) && (
          <div className="ml-3 flex-1">
            {label && (
              <label
                className={cn(
                  'font-medium leading-5',
                  currentSize.label,
                  error ? 'text-red-700' : 'text-gray-900',
                  disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p
                className={cn(
                  'leading-5 mt-1',
                  currentSize.description,
                  error ? 'text-red-600' : 'text-gray-500',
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

Checkbox.displayName = 'Checkbox'
