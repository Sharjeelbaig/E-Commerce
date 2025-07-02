import { render, screen } from '@testing-library/react'
import { FilterAccordion } from './FilterAccordion'

describe('FilterAccordion', () => {
  it('renders correctly', () => {
    render(<FilterAccordion>Test content</FilterAccordion>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<FilterAccordion className="custom-class">Test</FilterAccordion>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
