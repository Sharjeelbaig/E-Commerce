import { render, screen } from '@testing-library/react'
import { ProductCard } from './ProductCard'

describe('ProductCard', () => {
  it('renders correctly', () => {
    render(<ProductCard>Test content</ProductCard>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<ProductCard className="custom-class">Test</ProductCard>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
