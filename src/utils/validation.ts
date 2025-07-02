/**
 * Email validation using a more comprehensive regex
 */
export function isEmail(email: string): boolean {
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
  return emailRegex.test(email.trim())
}

/**
 * URL validation with protocol support
 */
export function isUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * International phone number validation
 */
export function isPhoneNumber(phone: string): boolean {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')

  // Check if it's between 7 and 15 digits (international standard)
  if (cleaned.length < 7 || cleaned.length > 15) {
    return false
  }

  // Basic format validation (allows various international formats)
  const phoneRegex = /^[\+]?[\d\s\-\(\)\.]{7,}$/
  return phoneRegex.test(phone)
}

/**
 * Strong password validation with customizable requirements
 */
export function isStrongPassword(
  password: string,
  options: {
    minLength?: number
    requireUppercase?: boolean
    requireLowercase?: boolean
    requireNumbers?: boolean
    requireSpecialChars?: boolean
  } = {}
): boolean {
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireNumbers = true,
    requireSpecialChars = true,
  } = options

  if (password.length < minLength) return false
  if (requireUppercase && !/[A-Z]/.test(password)) return false
  if (requireLowercase && !/[a-z]/.test(password)) return false
  if (requireNumbers && !/\d/.test(password)) return false
  if (requireSpecialChars && !/[@$!%*?&]/.test(password)) return false

  return true
}

/**
 * Credit card number validation using Luhn algorithm
 */
export function isCreditCard(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\D/g, '')

  if (cleaned.length < 13 || cleaned.length > 19) {
    return false
  }

  // Luhn algorithm
  let sum = 0
  let shouldDouble = false

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10)

    if (shouldDouble) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    shouldDouble = !shouldDouble
  }

  return sum % 10 === 0
}

/**
 * Validates if a string contains only letters (and optionally spaces)
 */
export function isAlpha(str: string, allowSpaces = false): boolean {
  const regex = allowSpaces ? /^[a-zA-Z\s]+$/ : /^[a-zA-Z]+$/
  return regex.test(str)
}

/**
 * Validates if a string contains only alphanumeric characters
 */
export function isAlphanumeric(str: string, allowSpaces = false): boolean {
  const regex = allowSpaces ? /^[a-zA-Z0-9\s]+$/ : /^[a-zA-Z0-9]+$/
  return regex.test(str)
}

/**
 * Validates if a string is a valid hexadecimal color
 */
export function isHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)
}

/**
 * Validates if a value is numeric
 */
export function isNumeric(value: string | number): boolean {
  if (typeof value === 'number') return !isNaN(value) && isFinite(value)
  return !isNaN(Number(value)) && !isNaN(parseFloat(value))
}

/**
 * Validates if a number is within a specific range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max
}

/**
 * Validates if a string length is within a specific range
 */
export function isLengthInRange(
  str: string,
  min: number,
  max: number
): boolean {
  return str.length >= min && str.length <= max
}

/**
 * Generic validation function type
 */
export type ValidationFunction<T> = (value: T) => boolean

/**
 * Validates a value against multiple validation functions
 */
export function validateMultiple<T>(
  value: T,
  validators: ValidationFunction<T>[]
): boolean {
  return validators.every(validator => validator(value))
}

/**
 * Validation result with error message
 */
export interface ValidationResult {
  isValid: boolean
  error?: string
}

/**
 * Advanced validation with error messages
 */
export function validate(
  value: any,
  rules: {
    required?: boolean | string
    email?: boolean | string
    minLength?: number | string
    maxLength?: number | string
    pattern?: RegExp | string
    custom?: (value: any) => string | null
  }
): ValidationResult {
  const stringValue = String(value || '').trim()

  // Required validation
  if (rules.required && !stringValue) {
    return {
      isValid: false,
      error:
        typeof rules.required === 'string'
          ? rules.required
          : 'This field is required',
    }
  }

  // Skip other validations if empty and not required
  if (!stringValue && !rules.required) {
    return { isValid: true }
  }

  // Email validation
  if (rules.email && !isEmail(stringValue)) {
    return {
      isValid: false,
      error:
        typeof rules.email === 'string'
          ? rules.email
          : 'Please enter a valid email address',
    }
  }

  // Min length validation
  if (
    typeof rules.minLength === 'number' &&
    stringValue.length < rules.minLength
  ) {
    return {
      isValid: false,
      error: `Must be at least ${rules.minLength} characters`,
    }
  }

  // Max length validation
  if (
    typeof rules.maxLength === 'number' &&
    stringValue.length > rules.maxLength
  ) {
    return {
      isValid: false,
      error: `Must be no more than ${rules.maxLength} characters`,
    }
  }

  // Pattern validation
  if (rules.pattern) {
    const pattern =
      typeof rules.pattern === 'string'
        ? new RegExp(rules.pattern)
        : rules.pattern
    if (!pattern.test(stringValue)) {
      return {
        isValid: false,
        error:
          typeof rules.pattern === 'string' ? rules.pattern : 'Invalid format',
      }
    }
  }

  // Custom validation
  if (rules.custom) {
    const customError = rules.custom(value)
    if (customError) {
      return {
        isValid: false,
        error: customError,
      }
    }
  }

  return { isValid: true }
}
