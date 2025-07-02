import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '../types/ecommerce'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: Omit<User, 'id' | 'createdAt' | 'addresses' | 'paymentMethods'>) => Promise<void>
  logout: () => void
  updateProfile: (userData: Partial<User>) => void
  setLoading: (loading: boolean) => void
}

// Mock users for development
const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Doe',
    addresses: [
      {
        id: 'addr-1',
        type: 'shipping',
        isDefault: true,
        firstName: 'John',
        lastName: 'Doe',
        streetAddress: '123 Main St',
        apartment: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'United States',
        phone: '(555) 123-4567'
      }
    ],
    paymentMethods: [
      {
        id: 'pm-1',
        type: 'card',
        isDefault: true,
        cardLast4: '4242',
        cardBrand: 'Visa',
        expiryMonth: 12,
        expiryYear: 2025
      }
    ],
    createdAt: '2023-01-01T00:00:00Z'
  }
]

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, _password: string) => {
        set({ isLoading: true })
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          // Find mock user
          const user = mockUsers.find(u => u.email === email)
          
          if (!user) {
            throw new Error('Invalid credentials')
          }

          set({
            user,
            isAuthenticated: true,
            isLoading: false
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      register: async (userData) => {
        set({ isLoading: true })
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          // Check if user already exists
          const existingUser = mockUsers.find(u => u.email === userData.email)
          if (existingUser) {
            throw new Error('User already exists')
          }

          const newUser: User = {
            ...userData,
            id: `user-${Date.now()}`,
            createdAt: new Date().toISOString(),
            addresses: [],
            paymentMethods: []
          }

          mockUsers.push(newUser)

          set({
            user: newUser,
            isAuthenticated: true,
            isLoading: false
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false
        })
      },

      updateProfile: (userData) => {
        const { user } = get()
        if (!user) return

        const updatedUser = { ...user, ...userData }
        set({ user: updatedUser })
      },

      setLoading: (loading) => {
        set({ isLoading: loading })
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
