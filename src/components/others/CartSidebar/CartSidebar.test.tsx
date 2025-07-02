import { render, screen } from '@testing-library/react'
import { CartSidebar } from './CartSidebar'

describe('CartSidebar', () => {
  it('renders correctly', () => {
    render(<CartSidebar>Test content</CartSidebar>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<CartSidebar className="custom-class">Test</CartSidebar>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
