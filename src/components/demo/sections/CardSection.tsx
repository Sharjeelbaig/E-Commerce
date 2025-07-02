import { ComponentShowcase } from '../ComponentShowcase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

interface CardSectionProps {
  variants: readonly string[]
  onCopy: (code: string, id: string) => void
  copiedCode: string | null
}

export function CardSection({
  variants,
  onCopy,
  copiedCode,
}: CardSectionProps) {
  const getCardCode = (variant: string) => {
    return `<Card variant="${variant}">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card content goes here...</p>
  </CardContent>
</Card>`
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {variants.map(variant => (
        <ComponentShowcase
          key={variant}
          title={variant}
          code={getCardCode(variant)}
          onCopy={onCopy}
          copyId={`card-${variant}`}
          isCopied={copiedCode === `card-${variant}`}
        >
          <Card variant={variant as any}>
            <CardHeader>
              <CardTitle className="text-base">{variant}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">
                This is a {variant} card variant showcasing the design style.
              </p>
              <div className="mt-3">
                <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  variant="{variant}"
                </code>
              </div>
            </CardContent>
          </Card>
        </ComponentShowcase>
      ))}
    </div>
  )
}
