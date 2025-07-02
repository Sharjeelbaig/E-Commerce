import { render, screen } from '@testing-library/react'
import { QuantitySelector } from './QuantitySelector'

describe('QuantitySelector', () => {
  it('renders correctly', () => {
    render(<QuantitySelector>Test content</QuantitySelector>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<QuantitySelector className="custom-class">Test</QuantitySelector>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
