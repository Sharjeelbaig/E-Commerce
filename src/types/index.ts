// E-commerce types
export * from './ecommerce'

// User types
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role?: 'admin' | 'user' | 'moderator'
  createdAt: string
  updatedAt: string
}

// API types
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
  errors?: string[]
}

export interface ApiError {
  message: string
  code: string
  status: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Theme types
export type Theme = 'light' | 'dark' | 'system'

export interface AppConfig {
  theme: Theme
  language: string
  notifications: boolean
  accessibility: {
    reducedMotion: boolean
    highContrast: boolean
  }
}

// Component prop types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

// Form types
export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'textarea' | 'select'
  required?: boolean
  placeholder?: string
  validation?: {
    required?: boolean
    minLength?: number
    maxLength?: number
    pattern?: RegExp
  }
}

// Navigation types
export interface NavigationItem {
  name: string
  href: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  children?: NavigationItem[]
}

// Event types
export type EventHandler<T = void> = (event?: T) => void
export type AsyncEventHandler<T = void> = (event?: T) => Promise<void>
