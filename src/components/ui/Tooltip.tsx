import { ReactNode, useState, useRef, ReactElement, cloneElement } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'

interface TooltipProps {
  content: ReactNode
  children: ReactElement
  position?: 'top' | 'bottom' | 'left' | 'right'
  variant?: 'default' | 'glass' | 'neo' | 'skeuo'
  delay?: number
  disabled?: boolean
  className?: string
}

export function Tooltip({
  content,
  children,
  position = 'top',
  variant = 'default',
  delay = 500,
  disabled = false,
  className,
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [coords, setState] = useState({ x: 0, y: 0 })
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>()
  const tooltipRef = useRef<HTMLDivElement>(null)

  const variants = {
    default: 'bg-gray-900 text-white shadow-lg',
    glass:
      'bg-gray-900/90 backdrop-blur-sm text-white shadow-lg border border-gray-700/50',
    neo: 'bg-gray-100 text-gray-900 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.7),inset_2px_2px_6px_rgba(0,0,0,0.15)] border border-gray-200',
    skeuo:
      'bg-gradient-to-b from-gray-800 to-gray-900 text-white shadow-lg border border-gray-700',
  }

  const positions = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
  }

  const arrows = {
    top: 'top-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent',
    bottom:
      'bottom-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent',
    left: 'left-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent',
    right:
      'right-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent',
  }

  const arrowColors = {
    default: {
      top: 'border-t-gray-900',
      bottom: 'border-b-gray-900',
      left: 'border-l-gray-900',
      right: 'border-r-gray-900',
    },
    glass: {
      top: 'border-t-gray-900/90',
      bottom: 'border-b-gray-900/90',
      left: 'border-l-gray-900/90',
      right: 'border-r-gray-900/90',
    },
    neo: {
      top: 'border-t-gray-100',
      bottom: 'border-b-gray-100',
      left: 'border-l-gray-100',
      right: 'border-r-gray-100',
    },
    skeuo: {
      top: 'border-t-gray-800',
      bottom: 'border-b-gray-800',
      left: 'border-l-gray-800',
      right: 'border-r-gray-800',
    },
  }

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (disabled) return

    const rect = e.currentTarget.getBoundingClientRect()
    setState({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
    }, delay)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsVisible(false)
  }

  if (disabled || !content) {
    return children
  }

  return (
    <>
      {cloneElement(children, {
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        onFocus: handleMouseEnter,
        onBlur: handleMouseLeave,
      })}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={tooltipRef}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'absolute z-50 px-3 py-2 text-sm rounded-lg pointer-events-none',
              'max-w-xs break-words',
              positions[position],
              variants[variant],
              className
            )}
            style={{
              left: coords.x,
              top: coords.y,
            }}
          >
            {content}
            {/* Arrow */}
            <div
              className={cn(
                'absolute w-0 h-0 border-4',
                arrows[position],
                arrowColors[variant][position]
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
