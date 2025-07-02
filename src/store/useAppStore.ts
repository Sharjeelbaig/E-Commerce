import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme, AppConfig } from '../types/index'

interface AppState {
  config: AppConfig
  isLoading: boolean
  error: string | null
  setTheme: (theme: Theme) => void
  setLanguage: (language: string) => void
  setNotifications: (enabled: boolean) => void
  setAccessibility: (accessibility: Partial<AppConfig['accessibility']>) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    set => ({
      config: {
        theme: 'system',
        language: 'en',
        notifications: true,
        accessibility: {
          reducedMotion: false,
          highContrast: false,
        },
      },
      isLoading: false,
      error: null,
      setTheme: theme =>
        set(state => ({
          config: { ...state.config, theme },
        })),
      setLanguage: language =>
        set(state => ({
          config: { ...state.config, language },
        })),
      setNotifications: notifications =>
        set(state => ({
          config: { ...state.config, notifications },
        })),
      setAccessibility: accessibility =>
        set(state => ({
          config: {
            ...state.config,
            accessibility: { ...state.config.accessibility, ...accessibility },
          },
        })),
      setLoading: isLoading => set({ isLoading }),
      setError: error => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'app-store',
      partialize: state => ({ config: state.config }),
    }
  )
)
