import { ReactNode, useState, HTMLAttributes, forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface TabItem {
  id: string
  label: ReactNode
  content: ReactNode
  disabled?: boolean
}

interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabItem[]
  defaultTab?: string
  variant?: 'default' | 'pills' | 'underline' | 'glass' | 'neo' | 'skeuo'
  orientation?: 'horizontal' | 'vertical'
  onChange?: (tabId: string) => void
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      items,
      defaultTab,
      variant = 'default',
      orientation = 'horizontal',
      onChange,
      ...props
    },
    ref
  ) => {
    const [activeTab, setActiveTab] = useState(defaultTab || items[0]?.id)

    const handleTabChange = (tabId: string) => {
      setActiveTab(tabId)
      onChange?.(tabId)
    }

    const tabVariants = {
      default: {
        container: 'border-b border-gray-200',
        tab: 'px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300 border-b-2 border-transparent transition-colors duration-200',
        activeTab: 'border-primary-500 text-primary-600',
        content: 'mt-4',
      },
      pills: {
        container: 'bg-gray-100 p-1 rounded-lg',
        tab: 'px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 rounded-md transition-all duration-200 relative',
        activeTab: 'text-white',
        content: 'mt-4',
      },
      underline: {
        container: '',
        tab: 'px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors duration-200 relative',
        activeTab: 'text-primary-600',
        content: 'mt-4',
      },
      glass: {
        container:
          'bg-white/10 backdrop-blur-sm border border-gray-200/30 p-1 rounded-lg',
        tab: 'px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 rounded-md transition-all duration-200 relative',
        activeTab: 'text-primary-600 bg-white/20',
        content: 'mt-4',
      },
      neo: {
        container:
          'bg-gray-100 p-1 rounded-lg shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)]',
        tab: 'px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 rounded-md transition-all duration-200 relative',
        activeTab:
          'text-primary-600 shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.7),inset_1px_1px_3px_rgba(0,0,0,0.15)]',
        content: 'mt-4',
      },
      skeuo: {
        container:
          'bg-gradient-to-b from-gray-100 to-gray-200 p-1 rounded-lg shadow-sm border border-gray-200',
        tab: 'px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 rounded-md transition-all duration-200 relative',
        activeTab:
          'text-primary-600 bg-gradient-to-b from-white to-gray-50 shadow-sm',
        content: 'mt-4',
      },
    }

    const currentVariant = tabVariants[variant]
    const isVertical = orientation === 'vertical'

    const activeItem = items.find(item => item.id === activeTab)

    return (
      <div
        ref={ref}
        className={cn(isVertical ? 'flex gap-6' : '', className)}
        {...props}
      >
        {/* Tab Navigation */}
        <div
          className={cn(
            'flex',
            isVertical ? 'flex-col min-w-[200px]' : 'flex-row',
            currentVariant.container
          )}
        >
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => !item.disabled && handleTabChange(item.id)}
              disabled={item.disabled}
              className={cn(
                currentVariant.tab,
                activeTab === item.id && currentVariant.activeTab,
                item.disabled && 'opacity-50 cursor-not-allowed',
                'disabled:hover:text-gray-500'
              )}
            >
              {/* Active indicator for pills variant */}
              {variant === 'pills' && activeTab === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary-500 rounded-md"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}

              {/* Active indicator for underline variant */}
              {variant === 'underline' && activeTab === item.id && (
                <motion.div
                  layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}

              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={cn(currentVariant.content, isVertical && 'flex-1')}>
          {activeItem && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {activeItem.content}
            </motion.div>
          )}
        </div>
      </div>
    )
  }
)

Tabs.displayName = 'Tabs'
