import { ReactNode, useState, HTMLAttributes, forwardRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'

interface AccordionItemProps {
  title: ReactNode
  children: ReactNode
  defaultOpen?: boolean
  disabled?: boolean
}

interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  items: AccordionItemProps[]
  variant?: 'default' | 'glass' | 'neo' | 'skeuo'
  allowMultiple?: boolean
  defaultOpenItems?: number[]
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      className,
      items,
      variant = 'default',
      allowMultiple = false,
      defaultOpenItems = [],
      ...props
    },
    ref
  ) => {
    const [openItems, setOpenItems] = useState<number[]>(
      defaultOpenItems.length > 0
        ? defaultOpenItems
        : items
            .map((item, index) => (item.defaultOpen ? index : -1))
            .filter(i => i !== -1)
    )

    const variants = {
      default: 'bg-white border border-gray-200 shadow-sm',
      glass: 'bg-white/20 backdrop-blur-sm border border-gray-200/30',
      neo: 'bg-gray-100 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)] border border-gray-200',
      skeuo:
        'bg-gradient-to-b from-white to-gray-50 border border-gray-200 shadow-sm',
    }

    const toggleItem = (index: number) => {
      if (items[index].disabled) return

      if (allowMultiple) {
        setOpenItems(prev =>
          prev.includes(index)
            ? prev.filter(i => i !== index)
            : [...prev, index]
        )
      } else {
        setOpenItems(prev => (prev.includes(index) ? [] : [index]))
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          'divide-y divide-gray-200 rounded-lg overflow-hidden',
          variants[variant],
          className
        )}
        {...props}
      >
        {items.map((item, index) => (
          <div key={index} className="group">
            {/* Header */}
            <button
              onClick={() => toggleItem(index)}
              disabled={item.disabled}
              className={cn(
                'w-full px-6 py-4 text-left transition-colors duration-200',
                'hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                openItems.includes(index) && 'bg-gray-50'
              )}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-gray-900">
                  {item.title}
                </div>
                <motion.div
                  animate={{ rotate: openItems.includes(index) ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 ml-2"
                >
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </motion.div>
              </div>
            </button>

            {/* Content */}
            <AnimatePresence>
              {openItems.includes(index) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 text-sm text-gray-700 bg-gray-50/50">
                    {item.children}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    )
  }
)

Accordion.displayName = 'Accordion'
