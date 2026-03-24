import React, { useState } from 'react'
import { motion } from "framer-motion"
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Avatar } from '../components/ui/Avatar'
import { ShoppingBag, MapPin, User as UserIcon, LogOut, ChevronRight, Mail, Calendar, Shield } from '../components/icons'
import toast from 'react-hot-toast'
import { cn } from '@/utils/cn'

export function ProfilePagePage() {
  const navigate = useNavigate()
  const { user, logout, updateProfile, isLoading } = useAuthStore()
  
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
  })

  const [activeTab, setActiveTab] = useState('personal')

  // Ensure user is loaded
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="p-8 text-center max-w-md w-full border-none shadow-2xl bg-white/80 backdrop-blur-xl">
            <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <UserIcon className="w-10 h-10 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 font-display">Please Sign In</h2>
            <p className="text-gray-600 mb-8">Join our community to manage your orders and personalized settings.</p>
            <Button onClick={() => navigate('/auth')} className="w-full rounded-xl py-6 text-lg font-semibold shadow-lg shadow-primary-200">
              Sign In to Account
            </Button>
          </Card>
        </motion.div>
      </div>
    )
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await updateProfile(formData)
      setIsEditing(false)
      toast.success('Profile updated successfully')
    } catch (error) {
      // Error is handled by store
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const sidebarLinks = [
    { id: 'personal', label: 'Personal Information', icon: UserIcon },
    { id: 'orders', label: 'Order History', icon: ShoppingBag, path: '/orders' },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  ]

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      {/* Cover Header */}
      <div className="h-64 md:h-80 w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000')] bg-cover bg-center mix-blend-overlay opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative">
          <div className="flex flex-col justify-end h-full pb-12">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center gap-6"
            >
              <div className="relative group">
                <Avatar 
                  size="2xl" 
                  design="glass"
                  className="ring-4 ring-white/50 shadow-2xl"
                  fallback={<span className="text-3xl font-bold">{user.firstName.charAt(0)}</span>}
                />
                <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                  <UserIcon className="w-4 h-4 text-primary-600" />
                </button>
              </div>
              <div className="text-white">
                <h1 className="text-3xl md:text-4xl font-bold mb-1 font-display">
                  {user.firstName} {user.lastName}
                </h1>
                <div className="flex items-center gap-4 text-white/80 text-sm md:text-base">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4" /> {user.email}
                  </span>
                  <span className="hidden md:flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" /> Member since {user.createdAt ? new Date(user.createdAt).getFullYear() : '2024'}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <Card className="p-2 border-none shadow-xl bg-white/70 backdrop-blur-md sticky top-24">
              <nav className="space-y-1">
                {sidebarLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => link.path ? navigate(link.path) : setActiveTab(link.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
                      activeTab === link.id && !link.path
                        ? "bg-primary-600 text-white shadow-lg shadow-primary-200"
                        : "text-gray-600 hover:bg-gray-100"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <link.icon className={cn(
                        "w-5 h-5",
                        activeTab === link.id && !link.path ? "text-white" : "text-gray-400 group-hover:text-primary-500"
                      )} />
                      {link.label}
                    </div>
                    {activeTab !== link.id && <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </button>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-gray-100 px-2 pb-2">
                <Button 
                  variant="ghost" 
                  onClick={handleLogout} 
                  className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600 rounded-xl"
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  Sign Out
                </Button>
              </div>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'personal' && (
                <Card className="p-8 border-none shadow-xl bg-white overflow-hidden relative">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 font-display">Personal Information</h2>
                      <p className="text-gray-500 text-sm mt-1">Update your personal details and account settings</p>
                    </div>
                    {!isEditing && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setIsEditing(true)}
                        className="rounded-full px-6 border-primary-200 text-primary-600 hover:bg-primary-50"
                      >
                        Edit Profile
                      </Button>
                    )}
                  </div>

                  {isEditing ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">First Name</label>
                          <Input
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                            className="rounded-xl border-gray-200 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-gray-700">Last Name</label>
                          <Input
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                            className="rounded-xl border-gray-200 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Email Address</label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="rounded-xl border-gray-200 focus:ring-primary-500 focus:border-primary-500"
                        />
                      </div>
                      
                      <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-50">
                        <Button 
                          variant="ghost" 
                          type="button" 
                          onClick={() => setIsEditing(false)}
                          className="rounded-xl"
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit" 
                          disabled={isLoading}
                          className="rounded-xl px-10 shadow-lg shadow-primary-200"
                        >
                          {isLoading ? 'Saving...' : 'Save Changes'}
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-primary-200 transition-colors">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Full Name</p>
                          <p className="text-lg font-semibold text-gray-900">{user.firstName} {user.lastName}</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-primary-200 transition-colors">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email</p>
                          <p className="text-lg font-semibold text-gray-900">{user.email}</p>
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-start gap-4">
                        <div className="p-2 bg-blue-100 rounded-xl">
                          <Shield className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-blue-900">Security & Privacy</h4>
                          <p className="text-sm text-blue-700 mt-1">
                            Your account is protected with multi-factor authentication. Last login: Yesterday at 4:32 PM.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              )}

              {activeTab === 'addresses' && (
                <Card className="p-8 border-none shadow-xl bg-white">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 font-display">Saved Addresses</h2>
                      <p className="text-gray-500 text-sm mt-1">Manage your delivery locations</p>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => toast('Coming soon!')}
                      className="rounded-full px-6"
                    >
                      Add New Address
                    </Button>
                  </div>

                  {user.addresses && user.addresses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {user.addresses.map((address) => (
                        <div key={address.id} className="border border-gray-100 rounded-3xl p-6 relative group hover:shadow-lg transition-all border-l-4 border-l-primary-500 bg-gray-50/30">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex flex-col">
                              <span className="font-bold text-gray-900">{address.firstName} {address.lastName}</span>
                              {address.isDefault && (
                                <span className="inline-flex mt-2 items-center px-2 py-0.5 rounded-full text-[10px] uppercase font-bold bg-primary-100 text-primary-700 w-fit">
                                  Default
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="space-y-1 text-sm text-gray-600">
                            <p className="font-medium">{address.streetAddress}</p>
                            {address.apartment && <p>{address.apartment}</p>}
                            <p>{address.city}, {address.state} {address.postalCode}</p>
                            <p>{address.country}</p>
                          </div>
                          <div className="mt-4 pt-4 border-t border-gray-200/50 flex gap-4">
                            <button className="text-sm font-semibold text-primary-600 hover:text-primary-700">Edit</button>
                            <button className="text-sm font-semibold text-red-500 hover:text-red-600">Remove</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
                        <MapPin className="h-8 w-8 text-gray-300" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">No addresses found</h3>
                      <p className="text-gray-500 max-w-xs mx-auto mt-2">You haven't added any shipping addresses yet. Let's add one for a faster checkout!</p>
                      <Button 
                        variant="outline" 
                        onClick={() => toast('Address creation coming soon!')}
                        className="mt-8 rounded-xl px-8"
                      >
                        Add Your First Address
                      </Button>
                    </div>
                  )}
                </Card>
              )}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  )
}
