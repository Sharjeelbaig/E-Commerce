import { useState, useCallback, useMemo } from 'react'

interface ValidationRule<T> {
  required?: boolean | string
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: T) => string | null
}

interface FieldConfig<T> {
  initialValue: T
  validation?: ValidationRule<T>
}

type FormConfig<T> = {
  [K in keyof T]: FieldConfig<T[K]>
}

interface FormState<T> {
  values: T
  errors: Partial<Record<keyof T, string>>
  touched: Partial<Record<keyof T, boolean>>
  isValid: boolean
  isSubmitting: boolean
}

/**
 * Custom hook for form state management with validation
 */
export function useForm<T extends Record<string, any>>(config: FormConfig<T>) {
  const initialValues = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(config).map(([key, { initialValue }]) => [
          key,
          initialValue,
        ])
      ) as T,
    [config]
  )

  const [state, setState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
    touched: {},
    isValid: true,
    isSubmitting: false,
  })

  const validateField = useCallback(
    (name: keyof T, value: T[keyof T]): string | null => {
      const fieldConfig = config[name]
      if (!fieldConfig?.validation) return null

      const { validation } = fieldConfig
      const stringValue = String(value || '')

      // Required validation
      if (validation.required && !stringValue.trim()) {
        return typeof validation.required === 'string'
          ? validation.required
          : `${String(name)} is required`
      }

      // Skip other validations if value is empty and not required
      if (!stringValue.trim()) return null

      // Min length validation
      if (validation.minLength && stringValue.length < validation.minLength) {
        return `${String(name)} must be at least ${validation.minLength} characters`
      }

      // Max length validation
      if (validation.maxLength && stringValue.length > validation.maxLength) {
        return `${String(name)} must be no more than ${validation.maxLength} characters`
      }

      // Pattern validation
      if (validation.pattern && !validation.pattern.test(stringValue)) {
        return `${String(name)} format is invalid`
      }

      // Custom validation
      if (validation.custom) {
        return validation.custom(value)
      }

      return null
    },
    [config]
  )

  const validateForm = useCallback(() => {
    const newErrors: Partial<Record<keyof T, string>> = {}
    let isValid = true

    Object.keys(config).forEach(key => {
      const error = validateField(key as keyof T, state.values[key as keyof T])
      if (error) {
        newErrors[key as keyof T] = error
        isValid = false
      }
    })

    setState(prev => ({ ...prev, errors: newErrors, isValid }))
    return isValid
  }, [config, state.values, validateField])

  const setValue = useCallback(
    (name: keyof T, value: T[keyof T]) => {
      setState(prev => {
        const newValues = { ...prev.values, [name]: value }
        const error = validateField(name, value)
        const newErrors = { ...prev.errors }

        if (error) {
          newErrors[name] = error
        } else {
          delete newErrors[name]
        }

        const isValid = Object.keys(newErrors).length === 0

        return {
          ...prev,
          values: newValues,
          errors: newErrors,
          isValid,
        }
      })
    },
    [validateField]
  )

  const setTouched = useCallback((name: keyof T, touched = true) => {
    setState(prev => ({
      ...prev,
      touched: { ...prev.touched, [name]: touched },
    }))
  }, [])

  const setSubmitting = useCallback((isSubmitting: boolean) => {
    setState(prev => ({ ...prev, isSubmitting }))
  }, [])

  const reset = useCallback(() => {
    setState({
      values: initialValues,
      errors: {},
      touched: {},
      isValid: true,
      isSubmitting: false,
    })
  }, [initialValues])

  const getFieldProps = useCallback(
    (name: keyof T) => ({
      value: state.values[name],
      onChange: (value: T[keyof T]) => setValue(name, value),
      onBlur: () => setTouched(name),
      error: state.touched[name] ? state.errors[name] : undefined,
    }),
    [state.values, state.errors, state.touched, setValue, setTouched]
  )

  return {
    values: state.values,
    errors: state.errors,
    touched: state.touched,
    isValid: state.isValid,
    isSubmitting: state.isSubmitting,
    setValue,
    setTouched,
    setSubmitting,
    validateForm,
    reset,
    getFieldProps,
  }
}
