import { ComponentShowcase } from '../ComponentShowcase'
import { Alert } from '@/components/ui/Alert'

interface AlertSectionProps {
  variants: readonly string[]
  designs: readonly string[]
  onCopy: (code: string, id: string) => void
  copiedCode: string | null
}

export function AlertSection({
  variants,
  designs,
  onCopy,
  copiedCode,
}: AlertSectionProps) {
  const getAlertCode = (variant: string) => {
    return `<Alert variant="${variant}" title="${variant.charAt(0).toUpperCase() + variant.slice(1)} Alert">
  Alert message content
</Alert>`
  }

  return (
    <>
      {/* Alert Variants */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {variants.map(variant => (
          <ComponentShowcase
            key={variant}
            title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} Alert`}
            code={getAlertCode(variant)}
            onCopy={onCopy}
            copyId={`alert-${variant}`}
            isCopied={copiedCode === `alert-${variant}`}
          >
            <Alert
              variant={variant as any}
              title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} Alert`}
            >
              This is a {variant} alert with some example content to demonstrate
              the styling.
            </Alert>
          </ComponentShowcase>
        ))}
      </div>

      {/* Alert Designs */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Design Variants
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {designs.map(design => (
            <ComponentShowcase
              key={design}
              title={`${design.charAt(0).toUpperCase() + design.slice(1)} Design`}
            >
              <Alert
                variant="info"
                design={design as any}
                title="Design Variant"
              >
                This alert showcases the {design} design style.
              </Alert>
            </ComponentShowcase>
          ))}
        </div>
      </div>
    </>
  )
}
