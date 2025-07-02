import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface ComponentSectionWrapperProps {
  title: string
  description: string
  delay?: number
  children: ReactNode
  className?: string
}

export function ComponentSectionWrapper({
  title,
  description,
  delay = 0,
  children,
  className = '',
}: ComponentSectionWrapperProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>
      {children}
    </motion.section>
  )
}
