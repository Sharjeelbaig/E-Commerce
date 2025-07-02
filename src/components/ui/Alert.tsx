import { ReactNode, HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'error'
  design?: 'default' | 'glass' | 'neo' | 'skeuo'
  icon?: ReactNode
  title?: string
  closable?: boolean
  onClose?: () => void
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      variant = 'info',
      design = 'default',
      icon,
      title,
      closable = false,
      onClose,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      info: {
        default: 'bg-blue-50 border-blue-200 text-blue-800',
        glass:
          'bg-blue-50/20 backdrop-blur-sm border-blue-200/30 text-blue-700',
        neo: 'bg-blue-50 border-blue-200 text-blue-800 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-blue-50 to-blue-100 border-blue-200 text-blue-800 shadow-sm',
      },
      success: {
        default: 'bg-green-50 border-green-200 text-green-800',
        glass:
          'bg-green-50/20 backdrop-blur-sm border-green-200/30 text-green-700',
        neo: 'bg-green-50 border-green-200 text-green-800 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-green-50 to-green-100 border-green-200 text-green-800 shadow-sm',
      },
      warning: {
        default: 'bg-yellow-50 border-yellow-200 text-yellow-800',
        glass:
          'bg-yellow-50/20 backdrop-blur-sm border-yellow-200/30 text-yellow-700',
        neo: 'bg-yellow-50 border-yellow-200 text-yellow-800 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-yellow-50 to-yellow-100 border-yellow-200 text-yellow-800 shadow-sm',
      },
      error: {
        default: 'bg-red-50 border-red-200 text-red-800',
        glass: 'bg-red-50/20 backdrop-blur-sm border-red-200/30 text-red-700',
        neo: 'bg-red-50 border-red-200 text-red-800 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)]',
        skeuo:
          'bg-gradient-to-b from-red-50 to-red-100 border-red-200 text-red-800 shadow-sm',
      },
    }

    const defaultIcons = {
      info: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
      ),
      success: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      ),
      warning: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.492-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
      ),
      error: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clipRule="evenodd"
          />
        </svg>
      ),
    }

    return (
      <div
        ref={ref}
        className={cn(
          'relative p-4 border rounded-lg',
          variants[variant][design],
          className
        )}
        {...props}
      >
        <div className="flex">
          {/* Icon */}
          <div className="flex-shrink-0">{icon || defaultIcons[variant]}</div>

          {/* Content */}
          <div className="ml-3 flex-1">
            {title && <h3 className="text-sm font-medium mb-1">{title}</h3>}
            {children && <div className="text-sm">{children}</div>}
          </div>

          {/* Close button */}
          {closable && onClose && (
            <div className="ml-auto pl-3">
              <button
                onClick={onClose}
                className="inline-flex text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-current rounded"
              >
                <span className="sr-only">Dismiss</span>
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }
)

Alert.displayName = 'Alert'
