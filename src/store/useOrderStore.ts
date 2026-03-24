import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Order } from '../types/ecommerce'
import { orderService } from '../services/order.service'

interface OrderState {
  orders: Order[]
  currentOrder: Order | null
  loading: boolean
  error: string | null
}

interface OrderActions {
  // Order management
  fetchOrders: () => Promise<void>
  getOrderById: (id: string) => Order | null
  
  // Order creation (from checkout)
  createOrder: (orderData: Partial<Order>) => Promise<Order>
  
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
      orders: [],
      currentOrder: null,
      loading: false,
      error: null,

      // Order management
      fetchOrders: async () => {
        set({ loading: true, error: null })
        try {
          const { orders } = await orderService.getOrders()
          set({ orders, loading: false })
        } catch (error) {
          set({ error: (error as Error).message, loading: false })
        }
      },

      getOrderById: (id: string) => {
        return get().orders.find(order => order.id === id) || null
      },

      // Order creation
      createOrder: async (orderData) => {
        set({ loading: true, error: null })
        
        try {
          const payload = {
            shippingAddressId: (orderData.shippingAddress as any)?.id || '',
            billingAddressId: (orderData.billingAddress as any)?.id || '',
            paymentMethod: orderData.paymentMethod || 'card'
          }

          const { order: newOrder } = await orderService.createOrder(payload)
          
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
