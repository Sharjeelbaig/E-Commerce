import { ComponentShowcase } from '../ComponentShowcase'
import { Button } from '@/components/ui/Button'

interface ButtonSectionProps {
  variants: readonly string[]
  sizes: readonly string[]
  onCopy: (code: string, id: string) => void
  copiedCode: string | null
}

export function ButtonSection({
  variants,
  sizes,
  onCopy,
  copiedCode,
}: ButtonSectionProps) {
  const getButtonCode = (variant: string) =>
    `<Button variant="${variant}">Click me</Button>`

  return (
    <>
      {/* Button Variants */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Variants</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {variants.map(variant => (
            <ComponentShowcase
              key={variant}
              title={variant}
              code={getButtonCode(variant)}
              onCopy={onCopy}
              copyId={`button-${variant}`}
              isCopied={copiedCode === `button-${variant}`}
            >
              <div className="flex flex-col items-center space-y-3">
                <Button variant={variant as any} className="w-full">
                  {variant}
                </Button>
                <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {variant}
                </code>
              </div>
            </ComponentShowcase>
          ))}
        </div>
      </div>

      {/* Button Sizes */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Sizes</h3>
        <ComponentShowcase title="Button Sizes">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {sizes.map(size => (
              <div key={size} className="flex flex-col items-center space-y-2">
                <Button variant="primary" size={size as any}>
                  Size {size}
                </Button>
                <code className="text-xs text-gray-500">{size}</code>
              </div>
            ))}
          </div>
        </ComponentShowcase>
      </div>

      {/* Button States */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-6">States</h3>
        <ComponentShowcase title="Button States">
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
        </ComponentShowcase>
      </div>
    </>
  )
}
