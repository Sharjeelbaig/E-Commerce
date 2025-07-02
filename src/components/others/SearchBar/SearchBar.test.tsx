import { render, screen } from '@testing-library/react'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('renders correctly', () => {
    render(<SearchBar>Test content</SearchBar>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<SearchBar className="custom-class">Test</SearchBar>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
