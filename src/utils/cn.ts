import { clsx, type ClassValue } from 'clsx'

/**
 * Utility function to combine CSS class names
 * Supports conditional classes and proper merging
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/**
 * Alternative alias for cn function
 */
export const classNames = cn
