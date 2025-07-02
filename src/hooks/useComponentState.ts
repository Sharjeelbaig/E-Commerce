import { useState, useCallback } from 'react'

export interface ComponentState {
  switches: Record<string, boolean>
  checkboxes: Record<string, boolean>
}

const initialSwitches = {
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
}

const initialCheckboxes = {
  sm: false,
  md: true,
  lg: false,
  default: true,
  glass: false,
  neo: true,
  skeuo: false,
  error: false,
  indeterminate: false,
}

export function useComponentState() {
  const [switches, setSwitches] = useState(initialSwitches)
  const [checkboxes, setCheckboxes] = useState(initialCheckboxes)

  const resetState = useCallback(() => {
    setSwitches(initialSwitches)
    setCheckboxes(initialCheckboxes)
  }, [])

  return {
    switches,
    setSwitches,
    checkboxes,
    setCheckboxes,
    resetState,
  }
}
