/// <reference types="vitest" />
import { render, screen, fireEvent } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { ComponentShowcase } from './ComponentShowcase'
import { Button } from '@/components/ui/Button'

// Mock the copy function
const mockCopy = vi.fn()

describe('ComponentShowcase', () => {
  const defaultProps = {
    title: 'Test Component',
    onCopy: mockCopy,
    copyId: 'test-component',
    isCopied: false,
    code: '<Button>Test</Button>',
  }

  beforeEach(() => {
    mockCopy.mockClear()
  })

  it('renders component title correctly', () => {
    render(
      <ComponentShowcase {...defaultProps}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    expect(screen.getByText('Test Component')).toBeInTheDocument()
  })

  it('renders description when provided', () => {
    render(
      <ComponentShowcase {...defaultProps} description="Test description">
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    expect(screen.getByText('Test description')).toBeInTheDocument()
  })

  it('renders children correctly', () => {
    render(
      <ComponentShowcase {...defaultProps}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    expect(
      screen.getByRole('button', { name: 'Test Button' })
    ).toBeInTheDocument()
  })

  it('shows copy button when code is provided', () => {
    render(
      <ComponentShowcase {...defaultProps}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    expect(
      screen.getByLabelText('Copy Test Component code')
    ).toBeInTheDocument()
  })

  it('calls onCopy when copy button is clicked', () => {
    render(
      <ComponentShowcase {...defaultProps}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    const copyButton = screen.getByLabelText('Copy Test Component code')
    fireEvent.click(copyButton)

    expect(mockCopy).toHaveBeenCalledWith(
      '<Button>Test</Button>',
      'test-component'
    )
  })

  it('shows check icon when isCopied is true', () => {
    render(
      <ComponentShowcase {...defaultProps} isCopied={true}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    // Check icon should be visible (green checkmark)
    const checkIcon = screen
      .getByLabelText('Copy Test Component code')
      .querySelector('.text-green-600')
    expect(checkIcon).toBeInTheDocument()
  })

  it('shows copy icon when isCopied is false', () => {
    render(
      <ComponentShowcase {...defaultProps} isCopied={false}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    // Copy icon should be visible
    const copyIcon = screen
      .getByLabelText('Copy Test Component code')
      .querySelector('.text-gray-400')
    expect(copyIcon).toBeInTheDocument()
  })

  it('hides copy button when no code is provided', () => {
    const propsWithoutCode = { ...defaultProps, code: undefined }
    render(
      <ComponentShowcase {...propsWithoutCode}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    expect(
      screen.queryByLabelText('Copy Test Component code')
    ).not.toBeInTheDocument()
  })

  it('applies custom className correctly', () => {
    const { container } = render(
      <ComponentShowcase {...defaultProps} className="custom-class">
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('has proper accessibility attributes', () => {
    render(
      <ComponentShowcase {...defaultProps}>
        <Button>Test Button</Button>
      </ComponentShowcase>
    )

    const copyButton = screen.getByLabelText('Copy Test Component code')
    expect(copyButton).toHaveAttribute('aria-label', 'Copy Test Component code')
  })
})
