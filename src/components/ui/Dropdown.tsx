import {
  ReactNode,
  useState,
  useRef,
  useEffect,
  HTMLAttributes,
  forwardRef,
} from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'

interface DropdownItem {
  id: string
  label: ReactNode
  icon?: ReactNode
  disabled?: boolean
  danger?: boolean
  onClick?: () => void
}

interface DropdownProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  trigger: ReactNode
  items: DropdownItem[]
  variant?: 'default' | 'glass' | 'neo' | 'skeuo'
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
  onSelect?: (item: DropdownItem) => void
  closeOnSelect?: boolean
  disabled?: boolean
}

export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      className,
      trigger,
      items,
      variant = 'default',
      placement = 'bottom-start',
      onSelect,
      closeOnSelect = true,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const variants = {
      default: 'bg-white border border-gray-200 shadow-lg',
      glass: 'bg-white/90 backdrop-blur-md border border-gray-200/50 shadow-lg',
      neo: 'bg-gray-100 shadow-[inset_-4px_-4px_12px_rgba(255,255,255,0.7),inset_4px_4px_12px_rgba(0,0,0,0.15)] border border-gray-200',
      skeuo:
        'bg-gradient-to-b from-white to-gray-50 border border-gray-200 shadow-xl',
    }

    const placements = {
      'bottom-start': 'top-full left-0 mt-2',
      'bottom-end': 'top-full right-0 mt-2',
      'top-start': 'bottom-full left-0 mb-2',
      'top-end': 'bottom-full right-0 mb-2',
    }

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false)
        }
      }

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside)
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }, [isOpen])

    const handleItemClick = (item: DropdownItem) => {
      if (item.disabled) return

      item.onClick?.()
      onSelect?.(item)

      if (closeOnSelect) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    return (
      <div
        ref={ref}
        className={cn('relative inline-block', className)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {/* Trigger */}
        <div
          onClick={() => !disabled && setIsOpen(!isOpen)}
          className={cn(
            'cursor-pointer',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          {trigger}
        </div>

        {/* Dropdown Menu */}
        <div ref={dropdownRef}>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.15 }}
                className={cn(
                  'absolute z-50 min-w-[200px] rounded-lg py-2',
                  placements[placement],
                  variants[variant]
                )}
              >
                {items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    disabled={item.disabled}
                    className={cn(
                      'w-full px-4 py-2 text-left text-sm transition-colors duration-150',
                      'hover:bg-gray-100 focus:bg-gray-100 focus:outline-none',
                      'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent',
                      'flex items-center gap-3',
                      item.danger &&
                        'text-red-600 hover:bg-red-50 focus:bg-red-50',
                      item.disabled && 'text-gray-400'
                    )}
                  >
                    {item.icon && (
                      <span className="flex-shrink-0 w-4 h-4">{item.icon}</span>
                    )}
                    <span className="flex-1">{item.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  }
)

Dropdown.displayName = 'Dropdown'
