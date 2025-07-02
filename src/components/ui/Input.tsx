import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  variant?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'primary-glass'
    | 'secondary-glass'
    | 'outline-glass'
    | 'primary-neo'
    | 'secondary-neo'
    | 'outline-neo'
    | 'primary-skeuo'
    | 'secondary-skeuo'
    | 'outline-skeuo'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, variant = 'default', ...props }, ref) => {
    const variants = {
      default:
        'block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
      primary:
        'block w-full rounded-lg border border-primary-300 bg-primary-50 px-3 py-2 text-sm placeholder-primary-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
      secondary:
        'block w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm placeholder-gray-400 focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500',
      outline:
        'block w-full rounded-lg border-2 border-gray-300 bg-transparent px-3 py-2 text-sm placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
      'primary-glass':
        'block w-full rounded-lg border border-primary-300/30 bg-primary-50/20 backdrop-blur-sm px-3 py-2 text-sm placeholder-primary-400/70 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
      'secondary-glass':
        'block w-full rounded-lg border border-gray-300/30 bg-gray-50/20 backdrop-blur-sm px-3 py-2 text-sm placeholder-gray-400/70 focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500',
      'outline-glass':
        'block w-full rounded-lg border border-gray-300/50 bg-white/10 backdrop-blur-sm px-3 py-2 text-sm placeholder-gray-400/70 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
      'primary-neo':
        'block w-full rounded-lg bg-gray-100 px-3 py-2 text-sm placeholder-primary-400 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.15),inset_-2px_-2px_6px_rgba(255,255,255,0.7)] focus:shadow-[inset_1px_1px_3px_rgba(0,0,0,0.15),inset_-1px_-1px_3px_rgba(255,255,255,0.7)] focus:outline-none',
      'secondary-neo':
        'block w-full rounded-lg bg-gray-100 px-3 py-2 text-sm placeholder-gray-400 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.15),inset_-2px_-2px_6px_rgba(255,255,255,0.7)] focus:shadow-[inset_1px_1px_3px_rgba(0,0,0,0.15),inset_-1px_-1px_3px_rgba(255,255,255,0.7)] focus:outline-none',
      'outline-neo':
        'block w-full rounded-lg bg-gray-100 border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.15),inset_-2px_-2px_6px_rgba(255,255,255,0.7)] focus:shadow-[inset_1px_1px_3px_rgba(0,0,0,0.15),inset_-1px_-1px_3px_rgba(255,255,255,0.7)] focus:outline-none',
      'primary-skeuo':
        'block w-full rounded-lg bg-gradient-to-b from-primary-50 to-primary-100 border border-primary-300 px-3 py-2 text-sm placeholder-primary-400 shadow-lg focus:from-primary-100 focus:to-primary-200 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
      'secondary-skeuo':
        'block w-full rounded-lg bg-gradient-to-b from-gray-50 to-gray-100 border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 shadow-lg focus:from-gray-100 focus:to-gray-200 focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500',
      'outline-skeuo':
        'block w-full rounded-lg bg-gradient-to-b from-white to-gray-50 border-2 border-gray-300 px-3 py-2 text-sm placeholder-gray-400 shadow-lg focus:from-gray-50 focus:to-gray-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
    }

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            variants[variant],
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
