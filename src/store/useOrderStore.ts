import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Order } from '../types/ecommerce'
import { orders } from '../constants/mockData'

interface OrderState {
  orders: Order[]
  currentOrder: Order | null
  loading: boolean
  error: string | null
}

interface OrderActions {
  // Order management
  getOrders: () => Order[]
  getOrderById: (id: string) => Order | null
  getOrdersByUserId: (userId: string) => Order[]
  
  // Order creation (from checkout)
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Order>
  
  // Order updates
  updateOrderStatus: (orderId: string, status: Order['status']) => void
  addTrackingNumber: (orderId: string, trackingNumber: string) => void
  
  // UI state
  setCurrentOrder: (order: Order | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Utility
  clearError: () => void
}

type OrderStore = OrderState & OrderActions

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      // Initial state
      orders: orders,
      currentOrder: null,
      loading: false,
      error: null,

      // Order management
      getOrders: () => {
        return get().orders
      },

      getOrderById: (id: string) => {
        const orders = get().orders
        return orders.find(order => order.id === id) || null
      },

      getOrdersByUserId: (userId: string) => {
        const orders = get().orders
        return orders.filter(order => order.userId === userId)
      },

      // Order creation
      createOrder: async (orderData) => {
        set({ loading: true, error: null })
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          const newOrder: Order = {
            ...orderData,
            id: `ord_${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            paymentStatus: 'pending',
            status: 'pending'
          }
          
          set(state => ({
            orders: [newOrder, ...state.orders],
            currentOrder: newOrder,
            loading: false
          }))
          
          return newOrder
        } catch (error) {
          set({ 
            loading: false, 
            error: error instanceof Error ? error.message : 'Failed to create order' 
          })
          throw error
        }
      },

      // Order updates
      updateOrderStatus: (orderId: string, status: Order['status']) => {
        set(state => ({
          orders: state.orders.map(order =>
            order.id === orderId
              ? { ...order, status, updatedAt: new Date().toISOString() }
              : order
          )
        }))
      },

      addTrackingNumber: (orderId: string, trackingNumber: string) => {
        set(state => ({
          orders: state.orders.map(order =>
            order.id === orderId
              ? { ...order, trackingNumber, updatedAt: new Date().toISOString() }
              : order
          )
        }))
      },

      // UI state
      setCurrentOrder: (order: Order | null) => {
        set({ currentOrder: order })
      },

      setLoading: (loading: boolean) => {
        set({ loading })
      },

      setError: (error: string | null) => {
        set({ error })
      },

      // Utility
      clearError: () => {
        set({ error: null })
      }
    }),
    {
      name: 'order-store',
      partialize: (state) => ({
        orders: state.orders,
        currentOrder: state.currentOrder
      })
    }
  )
)
