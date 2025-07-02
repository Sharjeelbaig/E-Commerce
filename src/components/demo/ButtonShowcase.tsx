import { useMemo, useCallback } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { CodeExampleCard } from '@/components/demo/CodeExampleCard'
import { ComponentSection } from '@/components/demo/ComponentSection'

interface ButtonShowcaseProps {
  copiedCode: string | null
  onCopy: (code: string, variant: string) => void
}

const BUTTON_VARIANTS = [
  'primary',
  'secondary',
  'outline',
  'ghost',
  'primary-glass',
  'secondary-glass',
  'outline-glass',
  'primary-neo',
  'secondary-neo',
  'outline-neo',
  'primary-skeuo',
  'secondary-skeuo',
  'outline-skeuo',
] as const

const BUTTON_SIZES = ['sm', 'md', 'lg'] as const

export function ButtonShowcase({ copiedCode, onCopy }: ButtonShowcaseProps) {
  const getButtonCode = useCallback((variant: string, size: string = 'md') => {
    return `<Button variant="${variant}" size="${size}">
  Button Text
</Button>`
  }, [])

  const variantCards = useMemo(
    () =>
      BUTTON_VARIANTS.map(variant => (
        <CodeExampleCard
          key={variant}
          title={variant}
          variant="button"
          code={getButtonCode(variant)}
          copiedCode={copiedCode}
          onCopy={onCopy}
        >
          <div className="flex flex-col items-center space-y-3">
            <Button variant={variant} className="w-full">
              {variant}
            </Button>
            <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {variant}
            </code>
          </div>
        </CodeExampleCard>
      )),
    [copiedCode, onCopy, getButtonCode]
  )

  return (
    <ComponentSection
      title="Buttons"
      description="Interactive button components with various styles and sizes."
      delay={0.1}
    >
      {/* Button Variants */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Variants</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {variantCards}
        </div>
      </div>

      {/* Button Sizes */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Sizes</h3>
        <Card variant="default">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {BUTTON_SIZES.map(size => (
                <div
                  key={size}
                  className="flex flex-col items-center space-y-2"
                >
                  <Button variant="primary" size={size}>
                    Size {size}
                  </Button>
                  <code className="text-xs text-gray-500">{size}</code>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Button States */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-6">States</h3>
        <Card variant="default">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col items-center space-y-2">
                <Button variant="primary">Normal</Button>
                <code className="text-xs text-gray-500">default</code>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Button variant="primary" loading>
                  Loading
                </Button>
                <code className="text-xs text-gray-500">loading</code>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Button variant="primary" disabled>
                  Disabled
                </Button>
                <code className="text-xs text-gray-500">disabled</code>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ComponentSection>
  )
}
