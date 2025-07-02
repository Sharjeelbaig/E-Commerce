import { render, screen } from '@testing-library/react'
import { ProductGrid } from './ProductGrid'

describe('ProductGrid', () => {
  it('renders correctly', () => {
    render(<ProductGrid>Test content</ProductGrid>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<ProductGrid className="custom-class">Test</ProductGrid>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
