import { render, screen } from '@testing-library/react'
import { CartItem } from './CartItem'

describe('CartItem', () => {
  it('renders correctly', () => {
    render(<CartItem>Test content</CartItem>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<CartItem className="custom-class">Test</CartItem>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
