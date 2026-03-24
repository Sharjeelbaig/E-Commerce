import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '../types/ecommerce'
import { authService } from '../services/auth.service'
import { firebaseAuthService } from '../services/firebase-auth.service'
import { userService } from '../services/user.service'
import { apiClient } from '../services/api'
import toast from 'react-hot-toast'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: Omit<User, 'id' | 'createdAt' | 'addresses' | 'paymentMethods'> & { password?: string }) => Promise<void>
  loginWithGoogle: () => Promise<void>
  logout: () => void
  updateProfile: (userData: Partial<User>) => Promise<void>
  setLoading: (loading: boolean) => void
  initAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          const { idToken } = await firebaseAuthService.signInWithEmail(email, password)
          const { token, user } = await authService.firebaseLogin(idToken)
          
          localStorage.setItem('auth-token', token)
          apiClient.setAuthToken(token)

          set({ user, isAuthenticated: true, isLoading: false })
          toast.success('Successfully logged in!')
        } catch (error: any) {
          set({ isLoading: false })
          toast.error(error.message || 'Failed to login')
          throw error
        }
      },

      register: async (userData) => {
        set({ isLoading: true })
        try {
          const { email, firstName, lastName } = userData
          const password = userData.password || 'password123' 
          
          const { idToken } = await firebaseAuthService.signUpWithEmail(email, password)
          const { token, user } = await authService.firebaseLogin(idToken, firstName, lastName)
          
          localStorage.setItem('auth-token', token)
          apiClient.setAuthToken(token)

          set({ user, isAuthenticated: true, isLoading: false })
          toast.success('Successfully registered!')
        } catch (error: any) {
          set({ isLoading: false })
          toast.error(error.message || 'Failed to register')
          throw error
        }
      },

      loginWithGoogle: async () => {
        set({ isLoading: true })
        try {
          const { idToken, user: firebaseUser } = await firebaseAuthService.signInWithGoogle()
          const names = firebaseUser.displayName?.split(' ') || []
          const firstName = names[0] || 'User'
          const lastName = names.slice(1).join(' ') || ''

          const { token, user } = await authService.firebaseLogin(idToken, firstName, lastName)
          
          localStorage.setItem('auth-token', token)
          apiClient.setAuthToken(token)

          set({ user, isAuthenticated: true, isLoading: false })
          toast.success('Successfully logged in with Google!')
        } catch (error: any) {
          set({ isLoading: false })
          toast.error(error.message || 'Failed to login with Google')
          throw error
        }
      },

      logout: async () => {
        try {
          await firebaseAuthService.logout()
        } catch (e) {} // ignore firebase logout error
        
        localStorage.removeItem('auth-token')
        apiClient.clearAuthToken()
        set({ user: null, isAuthenticated: false })
        toast.success('Successfully logged out')
      },

      updateProfile: async (userData) => {
        const { user } = get()
        if (!user) return

        try {
          const { user: updatedUser } = await userService.updateProfile(userData)
          set({ user: updatedUser })
          toast.success('Profile updated')
        } catch (error) {
          console.error('Failed to update profile:', error)
          toast.error('Failed to update profile')
          throw error
        }
      },

      setLoading: (loading) => {
        set({ isLoading: loading })
      },

      initAuth: async () => {
        const token = localStorage.getItem('auth-token')
        if (!token) return

        try {
          apiClient.setAuthToken(token)
          const { user } = await authService.getMe()
          set({ user, isAuthenticated: true })
        } catch (error) {
          console.error('Failed to init auth', error)
          localStorage.removeItem('auth-token')
          apiClient.clearAuthToken()
          set({ user: null, isAuthenticated: false })
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)
