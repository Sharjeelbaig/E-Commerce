import { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { CartSidebar } from '@/components/others/CartSidebar'
import { useCartStore } from '@/store/useCartStore'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { isOpen, toggleCart } = useCartStore()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartSidebar isOpen={isOpen} onClose={toggleCart} />
    </div>
  )
}
