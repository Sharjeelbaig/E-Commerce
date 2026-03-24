// App constants
export const APP_NAME = 'React Boilerplate Pro'
export const APP_DESCRIPTION =
  'A comprehensive React boilerplate with modern development practices'
export const APP_VERSION = '1.0.0'

// API constants
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'
export const DEFAULT_CURRENCY = 'USD'
export const API_TIMEOUT = 10000

// UI constants
export const TOAST_DURATION = 4000
export const ANIMATION_DURATION = 300
export const DEBOUNCE_DELAY = 300

// Local storage keys
export const STORAGE_KEYS = {
  APP_STORE: 'app-store',
  THEME: 'theme',
  USER_PREFERENCES: 'user-preferences',
} as const

// Routes
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  COMPONENTS: '/components',
} as const

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const

// Component-specific constants
export * from './components'
