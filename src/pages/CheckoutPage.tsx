import React, { useState, useEffect } from 'react'
import { motion } from "framer-motion"
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { useCartStore } from '../store/useCartStore'
import { useOrderStore } from '../store/useOrderStore'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { MapPin, CreditCard, ShoppingBag, CheckCircle } from '../components/icons'
import toast from 'react-hot-toast'
import { userService } from '../services/user.service'

export function CheckoutPage() {
  const navigate = useNavigate()
  const { user, updateProfile } = useAuthStore()
  
  // Cart Actions
  const items = useCartStore(state => state.items)
  const getCartProducts = useCartStore(state => state.getCartProducts)
  const clearCart = useCartStore(state => state.clearCart)
  const getSubtotal = useCartStore(state => state.getSubtotal)
  const getTax = useCartStore(state => state.getTax)
  const getShipping = useCartStore(state => state.getShipping)
  const getTotal = useCartStore(state => state.getTotal)

  const { createOrder } = useOrderStore()
  
  const [step, setStep] = useState(1) // 1: Shipping, 2: Payment, 3: Review
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  
  // Selected IDs
  const [selectedAddressId, setSelectedAddressId] = useState<string>('')
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('')
  const [paymentMethodName, setPaymentMethodName] = useState<string>('card')

  // New Address Form
  const [showNewAddress, setShowNewAddress] = useState(false)
  const [addressForm, setAddressForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    phone: ''
  })

  useEffect(() => {
    if (!user) {
      toast.error('Please sign in to checkout')
      navigate('/auth')
      return;
    }
    if (items.length === 0 && !orderComplete) {
      navigate('/cart')
      return;
    }
    
    // Auto-select default address and payment
    if (user.addresses && user.addresses.length > 0) {
      const defaultAddr = user.addresses.find(a => a.isDefault) || user.addresses[0]
      setSelectedAddressId(defaultAddr.id)
    } else {
      setShowNewAddress(true)
    }

    if (user.paymentMethods && user.paymentMethods.length > 0) {
      const defaultPay = user.paymentMethods.find(p => p.isDefault) || user.paymentMethods[0]
      setSelectedPaymentId(defaultPay.id)
      setPaymentMethodName(`Card ending in ${defaultPay.last4 || '****'}`)
    }
  }, [user, items.length, navigate, orderComplete])

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddressForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const saveNewAddress = async () => {
    try {
      setIsSubmitting(true)
      const { address: newAddr } = await userService.addAddress({
        ...addressForm,
        type: 'shipping',
        isDefault: user?.addresses?.length === 0
      })
      await updateProfile({}) // Refresh user from backend
      setSelectedAddressId(newAddr.id)
      setShowNewAddress(false)
      setIsSubmitting(false)
      toast.success('Address saved')
    } catch (e) {
      setIsSubmitting(false)
      toast.error('Failed to save address')
    }
  }

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast.error('Please select a shipping address')
      return
    }
    
    try {
      setIsSubmitting(true)
      await createOrder({
        shippingAddress: { id: selectedAddressId } as any,
        billingAddress: { id: selectedAddressId } as any,
        paymentMethod: paymentMethodName
      })
      
      clearCart()
      setOrderComplete(true)
      setIsSubmitting(false)
    } catch (e) {
      setIsSubmitting(false)
    }
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="max-w-md w-full p-8 text-center">
          <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for your purchase. We'll email you an order confirmation with details and tracking info.
          </p>
          <div className="space-y-4">
            <Button onClick={() => navigate('/profile')} className="w-full">
              View Order History
            </Button>
            <Button variant="outline" onClick={() => navigate('/products')} className="w-full">
              Continue Shopping
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (!user || items.length === 0) return null

  const cartProducts = getCartProducts()
  const subtotal = getSubtotal()
  const tax = getTax()
  const shipping = getShipping()
  const total = getTotal()

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Checkout Steps */}
          <div className="flex-1 space-y-6">
            
            {/* Step 1: Shipping */}
            <Card className={`p-6 ${step === 1 ? 'ring-2 ring-primary-500' : ''}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>1</div>
                  Shipping Address
                </h2>
                {step > 1 && (
                  <Button variant="ghost" size="sm" onClick={() => setStep(1)}>Edit</Button>
                )}
              </div>

              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4">
                  {!showNewAddress && user.addresses && user.addresses.length > 0 ? (
                    <div className="space-y-4">
                      {user.addresses.map((addr) => (
                        <div 
                          key={addr.id} 
                          className={`border rounded-lg p-4 cursor-pointer transition-colors ${selectedAddressId === addr.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300'}`}
                          onClick={() => setSelectedAddressId(addr.id)}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex items-start">
                              <MapPin className="text-gray-400 mt-1 mr-3 w-5 h-5 flex-shrink-0" />
                              <div>
                                <p className="font-medium text-gray-900">{addr.firstName} {addr.lastName}</p>
                                <p className="text-gray-600 text-sm">{addr.streetAddress}</p>
                                <p className="text-gray-600 text-sm">{addr.city}, {addr.state} {addr.postalCode}</p>
                                <p className="text-gray-600 text-sm">{addr.country}</p>
                              </div>
                            </div>
                            {selectedAddressId === addr.id && <CheckCircle className="text-primary-600 w-5 h-5" />}
                          </div>
                        </div>
                      ))}
                      <Button variant="outline" onClick={() => setShowNewAddress(true)}>Add New Address</Button>
                      
                      <div className="mt-6 flex justify-end">
                        <Button onClick={() => setStep(2)} disabled={!selectedAddressId}>Continue to Payment</Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                          <Input name="firstName" value={addressForm.firstName} onChange={handleAddressChange} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                          <Input name="lastName" value={addressForm.lastName} onChange={handleAddressChange} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                        <Input name="streetAddress" value={addressForm.streetAddress} onChange={handleAddressChange} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                          <Input name="city" value={addressForm.city} onChange={handleAddressChange} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">State / Province</label>
                          <Input name="state" value={addressForm.state} onChange={handleAddressChange} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                          <Input name="postalCode" value={addressForm.postalCode} onChange={handleAddressChange} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                          <Input name="phone" value={addressForm.phone} onChange={handleAddressChange} />
                        </div>
                      </div>
                      
                      <div className="mt-6 flex justify-end space-x-3">
                        {user.addresses && user.addresses.length > 0 && (
                          <Button variant="outline" onClick={() => setShowNewAddress(false)}>Cancel</Button>
                        )}
                        <Button onClick={saveNewAddress} disabled={isSubmitting || !addressForm.streetAddress}>Save Address</Button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </Card>

            {/* Step 2: Payment */}
            <Card className={`p-6 ${step === 2 ? 'ring-2 ring-primary-500' : ''} ${step < 2 ? 'opacity-50 pointer-events-none' : ''}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>2</div>
                  Payment Method
                </h2>
                {step > 2 && (
                  <Button variant="ghost" size="sm" onClick={() => setStep(2)}>Edit</Button>
                )}
              </div>

              {step === 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4 space-y-4">
                  <div className="border border-primary-500 bg-primary-50 rounded-lg p-4 cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center font-medium text-gray-900">
                        <CreditCard className="mr-2" /> Credit/Debit Card
                      </div>
                      <CheckCircle className="text-primary-600" />
                    </div>
                    
                    <div className="bg-white p-4 rounded border mt-3 space-y-4">
                      <p className="text-sm text-gray-500 mb-2">Note: This is a demo. No real charge will be made.</p>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Card Number</label>
                        <Input placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Expiration</label>
                          <Input placeholder="MM/YY" />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">CVC</label>
                          <Input placeholder="123" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-end">
                    <Button onClick={() => setStep(3)}>Review Order</Button>
                  </div>
                </motion.div>
              )}
            </Card>

            {/* Step 3: Review */}
            <Card className={`p-6 ${step === 3 ? 'ring-2 ring-primary-500' : ''} ${step < 3 ? 'opacity-50 pointer-events-none' : ''}`}>
              <div className="mb-4">
                <h2 className="text-xl font-semibold flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${step === 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>3</div>
                  Review & Confirm
                </h2>
              </div>

              {step === 3 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-4 space-y-6">
                  <p className="text-gray-600">Please review your order details below before placing carefully.</p>
                  
                  <Button 
                    className="w-full text-lg h-14" 
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Processing...' : `Place Order • $${total.toFixed(2)}`}
                  </Button>
                </motion.div>
              )}
            </Card>
            
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-96">
            <Card className="p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Order Summary
              </h2>
              
              <div className="max-h-64 overflow-y-auto mb-6 pr-2 space-y-4">
                {cartProducts.map(({ product, cartItem }) => (
                  <div key={product.id + JSON.stringify(cartItem.selectedVariants)} className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded flex-shrink-0">
                        {product.images?.length > 0 && (
                          <img src={product.images[0]} alt="" className="w-full h-full object-cover rounded" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{product.name}</p>
                        <p className="text-sm text-gray-500">Qty: {cartItem.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                      ${((product.salePrice || product.price) * cartItem.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="font-bold text-lg text-primary-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

      </div>
    </div>
  )
}
