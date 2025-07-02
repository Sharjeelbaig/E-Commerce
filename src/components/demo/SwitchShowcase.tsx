import { useCallback } from 'react'
import { Switch } from '@/components/ui/Switch'
import { Card, CardContent } from '@/components/ui/Card'
import { Check, Copy } from '@/components/icons'
import { ComponentSection } from '@/components/demo/ComponentSection'

interface SwitchShowcaseProps {
  switches: Record<string, boolean>
  setSwitches: React.Dispatch<React.SetStateAction<Record<string, boolean>>>
  copiedCode: string | null
  onCopy: (code: string, variant: string) => void
}

const SWITCH_SIZES = ['sm', 'md', 'lg'] as const
const SWITCH_COLORS = ['primary', 'success', 'warning', 'error'] as const
const SWITCH_VARIANTS = ['default', 'glass', 'neo', 'skeuo'] as const

export function SwitchShowcase({
  switches,
  setSwitches,
  copiedCode,
  onCopy,
}: SwitchShowcaseProps) {
  const handleSwitchChange = useCallback(
    (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setSwitches(prev => ({ ...prev, [key]: e.target.checked }))
    },
    [setSwitches]
  )

  const getSwitchCode = useCallback((variant: string, props: string = '') => {
    return `<Switch ${props ? `${props} ` : ''}variant="${variant}" label="Switch label" />`
  }, [])

  return (
    <ComponentSection
      title="Switches"
      description="Toggle switches for binary choices with different styles and colors."
      delay={0.8}
    >
      {/* Switch Sizes */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Sizes</h3>
        <Card variant="default">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4">
              {SWITCH_SIZES.map(size => (
                <div key={size} className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-gray-900">
                      Size {size}
                    </label>
                    <p className="text-sm text-gray-600">
                      Toggle switch in {size} size
                    </p>
                  </div>
                  <Switch
                    size={size}
                    checked={switches[size]}
                    onChange={handleSwitchChange(size)}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Switch Colors */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Colors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SWITCH_COLORS.map(color => (
            <Card key={color} variant="default" className="relative group">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900 capitalize">
                    {color}
                  </h4>
                  <button
                    onClick={() =>
                      onCopy(
                        getSwitchCode(color, `color="${color}"`),
                        `switch-${color}`
                      )
                    }
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                  >
                    {copiedCode === `switch-${color}` ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
                <Switch
                  color={color}
                  label={`${color.charAt(0).toUpperCase() + color.slice(1)} switch`}
                  description={`Toggle for ${color} variant`}
                  checked={switches[color]}
                  onChange={handleSwitchChange(color)}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Switch Variants */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Design Variants
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SWITCH_VARIANTS.map(variant => (
            <Card key={variant} variant="default">
              <CardContent className="p-4">
                <h4 className="font-medium text-gray-900 mb-4 capitalize">
                  {variant}
                </h4>
                <Switch
                  variant={variant}
                  label={`${variant.charAt(0).toUpperCase() + variant.slice(1)} switch`}
                  checked={switches[variant]}
                  onChange={handleSwitchChange(variant)}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ComponentSection>
  )
}
