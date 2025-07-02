import { ComponentShowcase } from '../ComponentShowcase'
import { Input } from '@/components/ui/Input'
import { Card, CardContent } from '@/components/ui/Card'

interface InputSectionProps {
  variants: readonly string[]
  onCopy: (code: string, id: string) => void
  copiedCode: string | null
}

export function InputSection({
  variants,
  onCopy,
  copiedCode,
}: InputSectionProps) {
  const getInputCode = (variant: string) => {
    return `<Input 
  variant="${variant}"
  label="Label"
  placeholder="Placeholder text..."
/>`
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {variants.map(variant => (
          <ComponentShowcase
            key={variant}
            title={variant.replace('-', ' ')}
            code={getInputCode(variant)}
            onCopy={onCopy}
            copyId={`input-${variant}`}
            isCopied={copiedCode === `input-${variant}`}
          >
            <div className="space-y-3">
              <Input
                variant={variant as any}
                placeholder={`${variant} input...`}
                label="Label"
              />
              <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded block">
                variant="{variant}"
              </code>
            </div>
          </ComponentShowcase>
        ))}
      </div>

      {/* Input States */}
      <div className="mt-12">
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
    </>
  )
}
