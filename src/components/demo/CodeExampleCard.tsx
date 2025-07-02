import { Copy, Check } from '@/components/icons'
import { Card, CardContent } from '@/components/ui/Card'

interface CodeExampleCardProps {
  title: string
  variant: string
  code: string
  copiedCode: string | null
  onCopy: (code: string, variant: string) => void
  children: React.ReactNode
}

export function CodeExampleCard({
  title,
  variant,
  code,
  copiedCode,
  onCopy,
  children,
}: CodeExampleCardProps) {
  const copyId = `${variant}-${title.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <Card variant="default" className="relative group">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-gray-900 capitalize">{title}</h4>
          <button
            onClick={() => onCopy(code, copyId)}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
          >
            {copiedCode === copyId ? (
              <Check className="w-4 h-4 text-green-600" />
            ) : (
              <Copy className="w-4 h-4 text-gray-400" />
            )}
          </button>
        </div>
        {children}
      </CardContent>
    </Card>
  )
}
