import { useState, useCallback } from 'react'
import { useCartStore } from '../store/useCartStore'
import { useAuthStore } from '../store/useAuthStore'
import type { Address, PaymentMethod, Order } from '../types/ecommerce'

interface CheckoutState {
  currentStep: number
  shippingAddress: Address | null
  billingAddress: Address | null
  paymentMethod: PaymentMethod | null
  shippingMethod: string
  isProcessing: boolean
  errors: Record<string, string>
}

const initialState: CheckoutState = {
  currentStep: 1,
  shippingAddress: null,
  billingAddress: null,
  paymentMethod: null,
  shippingMethod: 'standard',
  isProcessing: false,
  errors: {}
}

export function useCheckout() {
  const [state, setState] = useState<CheckoutState>(initialState)
  const cart = useCartStore()
  const { user } = useAuthStore()

  const setCurrentStep = useCallback((step: number) => {
    setState(prev => ({ ...prev, currentStep: step }))
  }, [])

  const setShippingAddress = useCallback((address: Address) => {
    setState(prev => ({ 
      ...prev, 
      shippingAddress: address,
      errors: { ...prev.errors, shippingAddress: '' }
    }))
  }, [])

  const setBillingAddress = useCallback((address: Address) => {
    setState(prev => ({ 
      ...prev, 
      billingAddress: address,
      errors: { ...prev.errors, billingAddress: '' }
    }))
  }, [])

  const setPaymentMethod = useCallback((payment: PaymentMethod) => {
    setState(prev => ({ 
      ...prev, 
      paymentMethod: payment,
      errors: { ...prev.errors, paymentMethod: '' }
    }))
  }, [])

  const setShippingMethod = useCallback((method: string) => {
    setState(prev => ({ ...prev, shippingMethod: method }))
  }, [])

  const validateStep = useCallback((step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1: // Shipping
        if (!state.shippingAddress) {
          newErrors.shippingAddress = 'Shipping address is required'
        }
        break
      case 2: // Payment
        if (!state.paymentMethod) {
          newErrors.paymentMethod = 'Payment method is required'
        }
        if (!state.billingAddress) {
          newErrors.billingAddress = 'Billing address is required'
        }
        break
    }

    setState(prev => ({ ...prev, errors: newErrors }))
    return Object.keys(newErrors).length === 0
  }, [state])

  const nextStep = useCallback(() => {
    if (validateStep(state.currentStep) && state.currentStep < 3) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }))
    }
  }, [state.currentStep, validateStep])

  const previousStep = useCallback(() => {
    if (state.currentStep > 1) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep - 1 }))
    }
  }, [state.currentStep])

  const calculateShippingCost = useCallback((method: string): number => {
    const subtotal = cart.getSubtotal()
    
    switch (method) {
      case 'express':
        return 15.99
      case 'overnight':
        return 25.99
      case 'standard':
      default:
        return subtotal > 100 ? 0 : 9.99
    }
  }, [cart])

  const getOrderSummary = useCallback(() => {
    const subtotal = cart.getSubtotal()
    const tax = cart.getTax()
    const shipping = calculateShippingCost(state.shippingMethod)
    const total = subtotal + tax + shipping

    return {
      subtotal,
      tax,
      shipping,
      total,
      items: cart.getCartProducts()
    }
  }, [cart, calculateShippingCost, state.shippingMethod])

  const processOrder = useCallback(async (): Promise<Order> => {
    if (!user || !state.shippingAddress || !state.billingAddress || !state.paymentMethod) {
      throw new Error('Missing required information')
    }

    setState(prev => ({ ...prev, isProcessing: true }))

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      const orderSummary = getOrderSummary()
      
      const order: Order = {
        id: `order-${Date.now()}`,
        userId: user.id,
        items: orderSummary.items.map(({ product, cartItem }) => ({
          productId: product.id,
          productName: product.name,
          quantity: cartItem.quantity,
          price: product.salePrice || product.price,
          total: (product.salePrice || product.price) * cartItem.quantity,
          image: product.images[0]
        })),
        subtotal: orderSummary.subtotal,
        tax: orderSummary.tax,
        shipping: orderSummary.shipping,
        total: orderSummary.total,
        status: 'pending',
        shippingAddress: state.shippingAddress,
        billingAddress: state.billingAddress,
        paymentMethod: state.paymentMethod.type,
        paymentStatus: 'paid',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        trackingNumber: `TRK${Date.now()}`,
        estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      }

      cart.clearCart()
      setState(initialState)
      
      return order
    } catch (error) {
      setState(prev => ({ ...prev, isProcessing: false }))
      throw error
    }
  }, [user, state, getOrderSummary, cart])

  const resetCheckout = useCallback(() => {
    setState(initialState)
  }, [])

  return {
    ...state,
    setCurrentStep,
    setShippingAddress,
    setBillingAddress,
    setPaymentMethod,
    setShippingMethod,
    nextStep,
    previousStep,
    calculateShippingCost,
    getOrderSummary,
    processOrder,
    resetCheckout,
    canProceed: validateStep(state.currentStep)
  }
}
