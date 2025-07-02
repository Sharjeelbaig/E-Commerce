import { ReactNode } from 'react'
import { Copy, Check } from '@/components/icons'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

interface ComponentShowcaseProps {
  title: string
  description?: string
  children: ReactNode
  code?: string
  onCopy?: (code: string, id: string) => void
  copyId?: string
  isCopied?: boolean
  className?: string
}

export function ComponentShowcase({
  title,
  description,
  children,
  code,
  onCopy,
  copyId,
  isCopied,
  className = '',
}: ComponentShowcaseProps) {
  return (
    <Card variant="default" className={`relative group ${className}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
          {code && onCopy && copyId && (
            <button
              onClick={() => onCopy(code, copyId)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
              aria-label={`Copy ${title} code`}
            >
              {isCopied ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4 text-gray-400" />
              )}
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">{children}</CardContent>
    </Card>
  )
}
