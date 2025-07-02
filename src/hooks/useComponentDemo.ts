import { useState, useCallback } from 'react'

interface ComponentDemoState {
  switches: Record<string, boolean>
  checkboxes: Record<string, boolean>
  selectedVariants: Record<string, string>
  activeTab: string
}

const INITIAL_STATE: ComponentDemoState = {
  switches: {
    sm: false,
    md: true,
    lg: false,
    primary: true,
    success: false,
    warning: true,
    error: false,
    default: true,
    glass: false,
    neo: true,
    skeuo: false,
  },
  checkboxes: {
    sm: false,
    md: true,
    lg: false,
    default: true,
    glass: false,
    neo: true,
    skeuo: false,
  },
  selectedVariants: {
    button: 'primary',
    input: 'primary',
    card: 'default',
    alert: 'info',
  },
  activeTab: 'overview',
}

export function useComponentDemo() {
  const [state, setState] = useState<ComponentDemoState>(INITIAL_STATE)

  const updateSwitches = useCallback((updates: Record<string, boolean>) => {
    setState(prev => ({
      ...prev,
      switches: { ...prev.switches, ...updates },
    }))
  }, [])

  const updateCheckboxes = useCallback((updates: Record<string, boolean>) => {
    setState(prev => ({
      ...prev,
      checkboxes: { ...prev.checkboxes, ...updates },
    }))
  }, [])

  const updateSelectedVariant = useCallback(
    (component: string, variant: string) => {
      setState(prev => ({
        ...prev,
        selectedVariants: { ...prev.selectedVariants, [component]: variant },
      }))
    },
    []
  )

  const setActiveTab = useCallback((tab: string) => {
    setState(prev => ({ ...prev, activeTab: tab }))
  }, [])

  const resetState = useCallback(() => {
    setState(INITIAL_STATE)
  }, [])

  return {
    ...state,
    updateSwitches,
    updateCheckboxes,
    updateSelectedVariant,
    setActiveTab,
    resetState,
  }
}
