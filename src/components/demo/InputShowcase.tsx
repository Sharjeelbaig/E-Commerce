import { useMemo, useCallback } from 'react'
import { Input } from '@/components/ui/Input'
import { Card, CardContent } from '@/components/ui/Card'
import { CodeExampleCard } from '@/components/demo/CodeExampleCard'
import { ComponentSection } from '@/components/demo/ComponentSection'

interface InputShowcaseProps {
  copiedCode: string | null
  onCopy: (code: string, variant: string) => void
}

const INPUT_VARIANTS = [
  'default',
  'primary',
  'secondary',
  'outline',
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

export function InputShowcase({ copiedCode, onCopy }: InputShowcaseProps) {
  const getInputCode = useCallback((variant: string) => {
    return `<Input 
  variant="${variant}"
  label="Label"
  placeholder="Placeholder text..."
/>`
  }, [])

  const variantCards = useMemo(
    () =>
      INPUT_VARIANTS.map(variant => (
        <CodeExampleCard
          key={variant}
          title={variant.replace('-', ' ')}
          variant="input"
          code={getInputCode(variant)}
          copiedCode={copiedCode}
          onCopy={onCopy}
        >
          <div className="space-y-3">
            <Input
              variant={variant}
              placeholder={`${variant} input...`}
              label="Label"
            />
            <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded block">
              variant="{variant}"
            </code>
          </div>
        </CodeExampleCard>
      )),
    [copiedCode, onCopy, getInputCode]
  )

  return (
    <ComponentSection
      title="Inputs"
      description="Form input components with different visual styles and states."
      delay={0.3}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {variantCards}
      </div>

      {/* Input States */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Input States
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="default">
            <CardContent className="p-4">
              <h4 className="font-medium text-gray-900 mb-3">Normal</h4>
              <Input
                variant="primary"
                label="Normal Input"
                placeholder="Enter text..."
              />
            </CardContent>
          </Card>
          <Card variant="default">
            <CardContent className="p-4">
              <h4 className="font-medium text-gray-900 mb-3">With Value</h4>
              <Input
                variant="primary"
                label="Input with Value"
                value="Sample text"
                readOnly
              />
            </CardContent>
          </Card>
          <Card variant="default">
            <CardContent className="p-4">
              <h4 className="font-medium text-gray-900 mb-3">Error State</h4>
              <Input
                variant="primary"
                label="Input with Error"
                placeholder="Enter text..."
                error="This field is required"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </ComponentSection>
  )
}
