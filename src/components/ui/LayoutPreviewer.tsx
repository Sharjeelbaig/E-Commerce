import { ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from '@/components/icons'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

interface LayoutPreviewerProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  className?: string
}

export function LayoutPreviewer({
  isOpen,
  onClose,
  title,
  children,
  className,
}: LayoutPreviewerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (typeof window === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Preview Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'fixed inset-4 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden',
              'flex flex-col',
              className
            )}
          >
            {/* Header with close button */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50/50">
              {title && (
                <h2 className="text-lg font-semibold text-gray-900">
                  {title}
                </h2>
              )}
              <div className="ml-auto">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  )
}

// Hook for managing the layout previewer state
export function useLayoutPreviewer() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeLayout, setActiveLayout] = useState<string | null>(null)

  const openPreviewer = (layoutName: string) => {
    setActiveLayout(layoutName)
    setIsOpen(true)
  }

  const closePreviewer = () => {
    setIsOpen(false)
    setActiveLayout(null)
  }

  return {
    isOpen,
    activeLayout,
    openPreviewer,
    closePreviewer,
  }
}

// Export types for external use
export type { LayoutPreviewerProps }
