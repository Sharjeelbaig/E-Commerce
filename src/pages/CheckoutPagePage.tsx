import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/useCartStore'
import { useAuthStore } from '../store/useAuthStore'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useOrderStore } from '../store/useOrderStore'
import { Card } from '../components/ui/Card'

export function CheckoutPage() {
  const navigate = useNavigate()
  const { items, getTotal, clearCart, getCartProducts } = useCartStore()
  const { user, isAuthenticated } = useAuthStore()
  const { createOrder } = useOrderStore()
  const cartProducts = getCartProducts()
  const total = getTotal()
  
  const [shippingForm, setShippingForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  })
  
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  })

  const [isProcessing, setIsProcessing] = useState(false)

  const handleShippingChange = (field: string, value: string) => {
    setShippingForm(prev => ({ ...prev, [field]: value }))
  }

  const handlePaymentChange = (field: string, value: string) => {
    setPaymentForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    
    try {
      // Create order data
      const orderData = {
        userId: user!.id,
        items: cartProducts.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          image: item.product.images[0],
          price: item.product.salePrice || item.product.price,
          quantity: item.cartItem.quantity,
          total: (item.product.salePrice || item.product.price) * item.cartItem.quantity
        })),
        subtotal: total,
        tax: total * 0.08, // 8% tax
        shipping: total > 50 ? 0 : 10, // Free shipping over $50
        total: total + (total * 0.08) + (total > 50 ? 0 : 10),
        status: 'processing' as const,
        shippingAddress: {
          id: 'addr_new',
          type: 'shipping' as const,
          isDefault: false,
          firstName: shippingForm.firstName,
          lastName: shippingForm.lastName,
          streetAddress: shippingForm.address,
          city: shippingForm.city,
          state: shippingForm.state,
          postalCode: shippingForm.zipCode,
          country: shippingForm.country,
          phone: '+1 (555) 123-4567' // Default phone
        },
        billingAddress: {
          id: 'addr_new',
          type: 'billing' as const,
          isDefault: false,
          firstName: shippingForm.firstName,
          lastName: shippingForm.lastName,
          streetAddress: shippingForm.address,
          city: shippingForm.city,
          state: shippingForm.state,
          postalCode: shippingForm.zipCode,
          country: shippingForm.country,
          phone: '+1 (555) 123-4567' // Default phone
        },
        paymentMethod: `**** **** **** ${paymentForm.cardNumber.slice(-4)}`,
        paymentStatus: 'paid' as const
      }
      
      // Create the order
      const newOrder = await createOrder(orderData)
      
      // Clear cart and redirect to order details
      clearCart()
      navigate(`/orders/${newOrder.id}`)
    } catch (error) {
      console.error('Checkout failed:', error)
      alert('Checkout failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Please Sign In</h2>
          <p className="text-gray-600 mb-6">You need to be signed in to proceed with checkout.</p>
          <Button onClick={() => navigate('/auth')}>
            Sign In
          </Button>
        </Card>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-6">Add some items to your cart before checkout.</p>
          <Button onClick={() => navigate('/products')}>
            Continue Shopping
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-8">
            {/* Shipping Information */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  value={shippingForm.firstName}
                  onChange={(e) => handleShippingChange('firstName', e.target.value)}
                  required
                />
                <Input
                  label="Last Name"
                  value={shippingForm.lastName}
                  onChange={(e) => handleShippingChange('lastName', e.target.value)}
                  required
                />
                <div className="col-span-2">
                  <Input
                    label="Email"
                    type="email"
                    value={shippingForm.email}
                    onChange={(e) => handleShippingChange('email', e.target.value)}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    label="Address"
                    value={shippingForm.address}
                    onChange={(e) => handleShippingChange('address', e.target.value)}
                    required
                  />
                </div>
                <Input
                  label="City"
                  value={shippingForm.city}
                  onChange={(e) => handleShippingChange('city', e.target.value)}
                  required
                />
                <Input
                  label="State"
                  value={shippingForm.state}
                  onChange={(e) => handleShippingChange('state', e.target.value)}
                  required
                />
                <Input
                  label="ZIP Code"
                  value={shippingForm.zipCode}
                  onChange={(e) => handleShippingChange('zipCode', e.target.value)}
                  required
                />
                <Input
                  label="Country"
                  value={shippingForm.country}
                  onChange={(e) => handleShippingChange('country', e.target.value)}
                  required
                />
              </div>
            </Card>

            {/* Payment Information */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Payment Information</h2>
              <div className="space-y-4">
                <Input
                  label="Card Number"
                  value={paymentForm.cardNumber}
                  onChange={(e) => handlePaymentChange('cardNumber', e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date"
                    value={paymentForm.expiryDate}
                    onChange={(e) => handlePaymentChange('expiryDate', e.target.value)}
                    placeholder="MM/YY"
                    required
                  />
                  <Input
                    label="CVV"
                    value={paymentForm.cvv}
                    onChange={(e) => handlePaymentChange('cvv', e.target.value)}
                    placeholder="123"
                    required
                  />
                </div>
                <Input
                  label="Name on Card"
                  value={paymentForm.nameOnCard}
                  onChange={(e) => handlePaymentChange('nameOnCard', e.target.value)}
                  required
                />
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 sticky top-6">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {cartProducts.map(({ product, cartItem }) => (
                  <div key={product.id} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-600">Qty: {cartItem.quantity}</p>
                      </div>
                    </div>
                    <p className="font-medium">${(product.price * cartItem.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>${(total * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={isProcessing}
                className="w-full mt-6"
                size="lg"
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </Button>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  )
}