import { useState } from 'react'
import { motion } from 'framer-motion'
import { Palette, Code, Copy, Check } from '@/components/icons'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Div } from '@/components/ui/Div'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Switch } from '@/components/ui/Switch'
import { Progress } from '@/components/ui/Progress'
import { Tooltip } from '@/components/ui/Tooltip'
import { Checkbox } from '@/components/ui/Checkbox'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { useComponentState } from '@/hooks/useComponentState'

export function ComponentsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const { switches, setSwitches, checkboxes, setCheckboxes } =
    useComponentState()
  const { copyToClipboard } = useCopyToClipboard(setCopiedCode)

  const buttonVariants = [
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

  const cardVariants = [
    'default',
    'elevated',
    'default-glass',
    'elevated-glass',
    'default-neo',
    'elevated-neo',
    'default-skeuo',
    'elevated-skeuo',
  ] as const

  const inputVariants = [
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

  const buttonSizes = ['sm', 'md', 'lg'] as const

  const getButtonCode = (variant: string, size: string = 'md') => {
    return `<Button variant="${variant}" size="${size}">
  Button Text
</Button>`
  }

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

  const getInputCode = (variant: string) => {
    return `<Input 
  variant="${variant}"
  label="Label"
  placeholder="Placeholder text..."
/>`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6">
            <Palette className="w-8 h-8 text-primary-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            UI Components
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive collection of UI components with multiple
            design variants including modern, glass morphism, neumorphism, and
            skeuomorphic styles.
          </p>
        </motion.div>

        {/* Components Sections */}
        <div className="space-y-20">
          {/* Buttons Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Buttons</h2>
              <p className="text-gray-600">
                Interactive button components with various styles and sizes.
              </p>
            </div>

            {/* Button Variants */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Variants
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {buttonVariants.map(variant => (
                  <Card
                    key={variant}
                    variant="default"
                    className="relative group"
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center space-y-3">
                        <Button variant={variant} className="w-full">
                          {variant}
                        </Button>
                        <div className="flex items-center justify-between w-full">
                          <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            {variant}
                          </code>
                          <button
                            onClick={() =>
                              copyToClipboard(
                                getButtonCode(variant),
                                `button-${variant}`
                              )
                            }
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                          >
                            {copiedCode === `button-${variant}` ? (
                              <Check className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-400" />
                            )}
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Button Sizes */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Sizes
              </h3>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {buttonSizes.map(size => (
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
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                States
              </h3>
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
          </motion.section>

          {/* Cards Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Cards</h2>
              <p className="text-gray-600">
                Flexible containers for displaying content with various styling
                options.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {cardVariants.map(variant => (
                <div key={variant} className="relative group">
                  <Card variant={variant}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{variant}</CardTitle>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              getCardCode(variant),
                              `card-${variant}`
                            )
                          }
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                        >
                          {copiedCode === `card-${variant}` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        This is a {variant} card variant showcasing the design
                        style.
                      </p>
                      <div className="mt-3">
                        <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          variant="{variant}"
                        </code>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Inputs Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Inputs</h2>
              <p className="text-gray-600">
                Form input components with different visual styles and states.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inputVariants.map(variant => (
                <Card
                  key={variant}
                  variant="default"
                  className="relative group"
                >
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900 capitalize">
                          {variant.replace('-', ' ')}
                        </h4>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              getInputCode(variant),
                              `input-${variant}`
                            )
                          }
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                        >
                          {copiedCode === `input-${variant}` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                      <Input
                        variant={variant}
                        placeholder={`${variant} input...`}
                        label="Label"
                      />
                      <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded block">
                        variant="{variant}"
                      </code>
                    </div>
                  </CardContent>
                </Card>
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
                    <h4 className="font-medium text-gray-900 mb-3">
                      With Value
                    </h4>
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
                    <h4 className="font-medium text-gray-900 mb-3">
                      Error State
                    </h4>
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
          </motion.section>

          {/* Usage Example */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Usage Example
              </h2>
              <p className="text-gray-600">
                A complete form showcasing different components working
                together.
              </p>
            </div>

            <Card variant="elevated" className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Sample Form
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <Input
                    variant="primary"
                    label="Full Name"
                    placeholder="Enter your full name"
                  />
                  <Input
                    variant="secondary"
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email"
                  />
                  <Input
                    variant="outline"
                    label="Company"
                    placeholder="Enter your company name"
                  />
                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button variant="primary" className="flex-1">
                      Submit Form
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Reset
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.section>

          {/* Div Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Div Components
              </h2>
              <p className="text-gray-600">
                Versatile container components with various design styles and
                layouts.
              </p>
            </div>

            {/* Div Variants Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Default */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Default</h3>
                <Div
                  variant="default"
                  padding="md"
                  className="min-h-[100px] flex items-center justify-center"
                >
                  <p className="text-gray-600">Default variant</p>
                </Div>
                <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                  <code className="text-sm text-gray-600">
                    variant="default"
                  </code>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        '<Div variant="default" padding="md">Content</Div>',
                        'div-default'
                      )
                    }
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copiedCode === 'div-default' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Card */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Card</h3>
                <Div
                  variant="card"
                  padding="md"
                  rounded="lg"
                  className="min-h-[100px] flex items-center justify-center"
                >
                  <p className="text-gray-600">Card variant</p>
                </Div>
                <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                  <code className="text-sm text-gray-600">variant="card"</code>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        '<Div variant="card" padding="md" rounded="lg">Content</Div>',
                        'div-card'
                      )
                    }
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copiedCode === 'div-card' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Glass */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Glass</h3>
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Background"
                    className="w-full h-[100px] object-cover rounded-lg"
                  />
                  <Div
                    variant="glass"
                    padding="md"
                    rounded="lg"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <p className="text-gray-800 font-medium">Glass morphism</p>
                  </Div>
                </div>
                <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                  <code className="text-sm text-gray-600">variant="glass"</code>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        '<Div variant="glass" padding="md" rounded="lg">Content</Div>',
                        'div-glass'
                      )
                    }
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copiedCode === 'div-glass' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Neo */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">
                  Neumorphism
                </h3>
                <Div
                  variant="neo"
                  padding="md"
                  rounded="lg"
                  className="min-h-[100px] flex items-center justify-center"
                >
                  <p className="text-gray-600">Neumorphism style</p>
                </Div>
                <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                  <code className="text-sm text-gray-600">variant="neo"</code>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        '<Div variant="neo" padding="md" rounded="lg">Content</Div>',
                        'div-neo'
                      )
                    }
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copiedCode === 'div-neo' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Hero */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Hero</h3>
                <Div
                  variant="hero"
                  padding="md"
                  rounded="lg"
                  className="min-h-[100px] flex items-center justify-center"
                >
                  <p className="text-white font-medium">Hero section</p>
                </Div>
                <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                  <code className="text-sm text-gray-600">variant="hero"</code>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        '<Div variant="hero" padding="md" rounded="lg">Content</Div>',
                        'div-hero'
                      )
                    }
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copiedCode === 'div-hero' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Skeuo */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">
                  Skeuomorphic
                </h3>
                <Div
                  variant="skeuo"
                  padding="md"
                  rounded="lg"
                  shadow="md"
                  className="min-h-[100px] flex items-center justify-center"
                >
                  <p className="text-gray-600">Skeuomorphic design</p>
                </Div>
                <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md">
                  <code className="text-sm text-gray-600">variant="skeuo"</code>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        '<Div variant="skeuo" padding="md" rounded="lg" shadow="md">Content</Div>',
                        'div-skeuo'
                      )
                    }
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copiedCode === 'div-skeuo' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Layout Examples */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Container Layout */}
              <Card variant="default">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    Container Layout
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Div
                    variant="container"
                    padding="lg"
                    rounded="lg"
                    className="bg-gradient-to-r from-blue-50 to-indigo-50"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Div
                        variant="card"
                        padding="md"
                        rounded="md"
                        className="text-center"
                      >
                        <img
                          src="https://images.pexels.com/photos/1591061/pexels-photo-1591061.jpeg?auto=compress&cs=tinysrgb&w=200"
                          alt="Feature 1"
                          className="w-16 h-16 object-cover rounded-full mx-auto mb-3"
                        />
                        <h4 className="font-medium text-gray-900">
                          Feature One
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Container with cards
                        </p>
                      </Div>
                      <Div
                        variant="card"
                        padding="md"
                        rounded="md"
                        className="text-center"
                      >
                        <img
                          src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=200"
                          alt="Feature 2"
                          className="w-16 h-16 object-cover rounded-full mx-auto mb-3"
                        />
                        <h4 className="font-medium text-gray-900">
                          Feature Two
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Responsive layout
                        </p>
                      </Div>
                      <Div
                        variant="card"
                        padding="md"
                        rounded="md"
                        className="text-center"
                      >
                        <img
                          src="https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=200"
                          alt="Feature 3"
                          className="w-16 h-16 object-cover rounded-full mx-auto mb-3"
                        />
                        <h4 className="font-medium text-gray-900">
                          Feature Three
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Modern design
                        </p>
                      </Div>
                    </div>
                  </Div>
                </CardContent>
              </Card>

              {/* Glass Effect with Background */}
              <Card variant="default">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    Glass Morphism
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative rounded-lg overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=500"
                      alt="Beautiful landscape"
                      className="w-full h-48 object-cover"
                    />
                    <Div
                      variant="glass"
                      padding="lg"
                      className="absolute inset-4 rounded-lg flex flex-col justify-center"
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Glass Effect
                      </h3>
                      <p className="text-gray-700">
                        Beautiful glass morphism overlay with backdrop blur
                        effect.
                      </p>
                      <Button
                        variant="outline"
                        className="mt-4 w-fit bg-white/20 backdrop-blur-sm border-white/30 text-gray-800 hover:bg-white/30"
                      >
                        Learn More
                      </Button>
                    </Div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Alert Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Alerts</h2>
              <p className="text-gray-600">
                Display important messages and notifications with various styles
                and variants.
              </p>
            </div>

            {/* Alert Variants */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {(['info', 'success', 'warning', 'error'] as const).map(
                variant => (
                  <Card
                    key={variant}
                    variant="default"
                    className="relative group"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900 capitalize">
                          {variant}
                        </h4>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              `<Alert variant="${variant}" title="${variant.charAt(0).toUpperCase() + variant.slice(1)} Alert">Alert message content</Alert>`,
                              `alert-${variant}`
                            )
                          }
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                        >
                          {copiedCode === `alert-${variant}` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                      <Alert
                        variant={variant}
                        title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} Alert`}
                      >
                        This is a {variant} alert with some example content to
                        demonstrate the styling.
                      </Alert>
                    </CardContent>
                  </Card>
                )
              )}
            </div>

            {/* Alert Designs */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Design Variants
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(['default', 'glass', 'neo', 'skeuo'] as const).map(design => (
                  <Card key={design} variant="default">
                    <CardContent className="p-4">
                      <h4 className="font-medium text-gray-900 mb-3 capitalize">
                        {design}
                      </h4>
                      <Alert
                        variant="info"
                        design={design}
                        title="Design Variant"
                      >
                        This alert showcases the {design} design style.
                      </Alert>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Badge Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Badges</h2>
              <p className="text-gray-600">
                Small status indicators and labels with multiple styles and
                sizes.
              </p>
            </div>

            {/* Badge Variants */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {(
                [
                  'default',
                  'secondary',
                  'success',
                  'warning',
                  'error',
                  'info',
                ] as const
              ).map(variant => (
                <Card
                  key={variant}
                  variant="default"
                  className="relative group"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-gray-900 capitalize">
                        {variant}
                      </h4>
                      <button
                        onClick={() =>
                          copyToClipboard(
                            `<Badge variant="${variant}">${variant}</Badge>`,
                            `badge-${variant}`
                          )
                        }
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                      >
                        {copiedCode === `badge-${variant}` ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant={variant} size="sm">
                        {variant}
                      </Badge>
                      <Badge variant={variant} size="md">
                        {variant}
                      </Badge>
                      <Badge variant={variant} size="lg">
                        {variant}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Badge Designs */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Design Styles
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(['default', 'glass', 'neo', 'skeuo'] as const).map(design => (
                  <Card key={design} variant="default">
                    <CardContent className="p-4 text-center">
                      <h4 className="font-medium text-gray-900 mb-3 capitalize">
                        {design}
                      </h4>
                      <div className="space-y-2">
                        <Badge variant="success" design={design}>
                          Success
                        </Badge>
                        <br />
                        <Badge variant="warning" design={design}>
                          Warning
                        </Badge>
                        <br />
                        <Badge variant="error" design={design}>
                          Error
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Avatar Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Avatars</h2>
              <p className="text-gray-600">
                User profile images and placeholders with different sizes and
                styles.
              </p>
            </div>

            {/* Avatar Sizes */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Sizes
              </h3>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-end gap-4">
                    {(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const).map(
                      size => (
                        <div
                          key={size}
                          className="flex flex-col items-center space-y-2"
                        >
                          <Avatar
                            size={size}
                            src="https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=200"
                            alt="User"
                          />
                          <code className="text-xs text-gray-500">{size}</code>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Avatar Variants */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Shapes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {(['circle', 'square', 'rounded'] as const).map(variant => (
                  <Card
                    key={variant}
                    variant="default"
                    className="relative group"
                  >
                    <CardContent className="p-4 text-center">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900 capitalize">
                          {variant}
                        </h4>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              `<Avatar variant="${variant}" src="..." alt="User" />`,
                              `avatar-${variant}`
                            )
                          }
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                        >
                          {copiedCode === `avatar-${variant}` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                      <Avatar
                        variant={variant}
                        size="lg"
                        src="https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=200"
                        alt="User"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Avatar with Status */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Status Indicators
              </h3>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-6">
                    {(['online', 'offline', 'away', 'busy'] as const).map(
                      status => (
                        <div
                          key={status}
                          className="flex flex-col items-center space-y-2"
                        >
                          <Avatar
                            size="lg"
                            src="https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=200"
                            alt="User"
                            status={status}
                          />
                          <code className="text-xs text-gray-500 capitalize">
                            {status}
                          </code>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Switch Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Switches
              </h2>
              <p className="text-gray-600">
                Toggle switches for binary choices with different styles and
                colors.
              </p>
            </div>

            {/* Switch Sizes */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Sizes
              </h3>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4">
                    {(['sm', 'md', 'lg'] as const).map(size => (
                      <div
                        key={size}
                        className="flex items-center justify-between"
                      >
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
                          onChange={e =>
                            setSwitches(prev => ({
                              ...prev,
                              [size]: e.target.checked,
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Switch Colors */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Colors
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(['primary', 'success', 'warning', 'error'] as const).map(
                  color => (
                    <Card
                      key={color}
                      variant="default"
                      className="relative group"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900 capitalize">
                            {color}
                          </h4>
                          <button
                            onClick={() =>
                              copyToClipboard(
                                `<Switch color="${color}" label="${color} switch" defaultChecked />`,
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
                          onChange={e =>
                            setSwitches(prev => ({
                              ...prev,
                              [color]: e.target.checked,
                            }))
                          }
                        />
                      </CardContent>
                    </Card>
                  )
                )}
              </div>
            </div>

            {/* Switch Variants */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Design Variants
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(['default', 'glass', 'neo', 'skeuo'] as const).map(
                  variant => (
                    <Card key={variant} variant="default">
                      <CardContent className="p-4">
                        <h4 className="font-medium text-gray-900 mb-4 capitalize">
                          {variant}
                        </h4>
                        <Switch
                          variant={variant}
                          label={`${variant.charAt(0).toUpperCase() + variant.slice(1)} switch`}
                          checked={switches[variant]}
                          onChange={e =>
                            setSwitches(prev => ({
                              ...prev,
                              [variant]: e.target.checked,
                            }))
                          }
                        />
                      </CardContent>
                    </Card>
                  )
                )}
              </div>
            </div>
          </motion.section>

          {/* Progress Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Progress Bars
              </h2>
              <p className="text-gray-600">
                Visual indicators for showing progress and completion status.
              </p>
            </div>

            {/* Progress Variants */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Variants
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {(
                  ['default', 'success', 'warning', 'error', 'info'] as const
                ).map(variant => (
                  <Card
                    key={variant}
                    variant="default"
                    className="relative group"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900 capitalize">
                          {variant}
                        </h4>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              `<Progress variant="${variant}" value={65} showLabel />`,
                              `progress-${variant}`
                            )
                          }
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                        >
                          {copiedCode === `progress-${variant}` ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                      <div className="space-y-3">
                        <Progress variant={variant} value={65} showLabel />
                        <Progress variant={variant} value={40} size="sm" />
                        <Progress variant={variant} value={85} size="lg" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Progress Designs */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Design Styles
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(['default', 'glass', 'neo', 'skeuo'] as const).map(design => (
                  <Card key={design} variant="default">
                    <CardContent className="p-4">
                      <h4 className="font-medium text-gray-900 mb-4 capitalize">
                        {design}
                      </h4>
                      <div className="space-y-3">
                        <Progress
                          design={design}
                          variant="success"
                          value={75}
                          showLabel
                          label="Success Progress"
                        />
                        <Progress
                          design={design}
                          variant="warning"
                          value={45}
                          showLabel
                          label="Warning Progress"
                        />
                        <Progress
                          design={design}
                          variant="error"
                          value={25}
                          showLabel
                          label="Error Progress"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Animated Progress */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Animated & Striped
              </h3>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Animated Progress
                      </label>
                      <Progress variant="info" value={60} animated showLabel />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Striped Progress
                      </label>
                      <Progress
                        variant="success"
                        value={75}
                        striped
                        showLabel
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Animated + Striped
                      </label>
                      <Progress
                        variant="warning"
                        value={50}
                        animated
                        striped
                        showLabel
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Tooltip Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Tooltips
              </h2>
              <p className="text-gray-600">
                Contextual information displayed on hover with various
                positioning options.
              </p>
            </div>

            {/* Tooltip Positions */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Positions
              </h3>
              <Card variant="default">
                <CardContent className="p-12">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
                    {(['top', 'bottom', 'left', 'right'] as const).map(
                      position => (
                        <Tooltip
                          key={position}
                          content={`This is a ${position} tooltip`}
                          position={position}
                        >
                          <Button variant="outline">
                            Hover for {position}
                          </Button>
                        </Tooltip>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tooltip Variants */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Design Variants
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(['default', 'glass', 'neo', 'skeuo'] as const).map(
                  variant => (
                    <Card
                      key={variant}
                      variant="default"
                      className="relative group"
                    >
                      <CardContent className="p-4 text-center">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900 capitalize">
                            {variant}
                          </h4>
                          <button
                            onClick={() =>
                              copyToClipboard(
                                `<Tooltip content="Tooltip content" variant="${variant}"><Button>Hover me</Button></Tooltip>`,
                                `tooltip-${variant}`
                              )
                            }
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                          >
                            {copiedCode === `tooltip-${variant}` ? (
                              <Check className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-400" />
                            )}
                          </button>
                        </div>
                        <Tooltip
                          content={`This is a ${variant} tooltip with styling`}
                          variant={variant}
                        >
                          <Button variant="primary">
                            {variant.charAt(0).toUpperCase() + variant.slice(1)}
                          </Button>
                        </Tooltip>
                      </CardContent>
                    </Card>
                  )
                )}
              </div>
            </div>

            {/* Tooltip Examples */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Usage Examples
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card variant="default">
                  <CardContent className="p-6">
                    <h4 className="font-medium text-gray-900 mb-4">
                      Interactive Elements
                    </h4>
                    <div className="flex flex-wrap gap-4">
                      <Tooltip content="Save your work">
                        <Button variant="primary">Save</Button>
                      </Tooltip>
                      <Tooltip content="Delete this item permanently">
                        <Button variant="outline">Delete</Button>
                      </Tooltip>
                      <Tooltip content="Get help and documentation">
                        <Button variant="ghost">Help</Button>
                      </Tooltip>
                    </div>
                  </CardContent>
                </Card>
                <Card variant="default">
                  <CardContent className="p-6">
                    <h4 className="font-medium text-gray-900 mb-4">
                      With Other Components
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Tooltip content="Online status indicator">
                          <Avatar
                            size="md"
                            src="https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=200"
                            alt="User"
                            status="online"
                          />
                        </Tooltip>
                        <div>
                          <p className="font-medium">John Doe</p>
                          <Tooltip content="This user is currently active">
                            <Badge variant="success">Active</Badge>
                          </Tooltip>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.section>

          {/* Checkbox Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Checkboxes
              </h2>
              <p className="text-gray-600">
                Interactive checkbox inputs for multiple selections with various
                styles and states.
              </p>
            </div>

            {/* Checkbox Sizes */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Sizes
              </h3>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4">
                    {(['sm', 'md', 'lg'] as const).map(size => (
                      <div
                        key={size}
                        className="flex items-center justify-between"
                      >
                        <div>
                          <label className="font-medium text-gray-900">
                            Size {size}
                          </label>
                          <p className="text-sm text-gray-600">
                            Checkbox in {size} size
                          </p>
                        </div>
                        <Checkbox
                          size={size}
                          label={`${size} checkbox`}
                          checked={checkboxes[size]}
                          onChange={e =>
                            setCheckboxes(prev => ({
                              ...prev,
                              [size]: e.target.checked,
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Checkbox Variants */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Design Variants
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(['default', 'glass', 'neo', 'skeuo'] as const).map(
                  variant => (
                    <Card
                      key={variant}
                      variant="default"
                      className="relative group"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-gray-900 capitalize">
                            {variant}
                          </h4>
                          <button
                            onClick={() =>
                              copyToClipboard(
                                `<Checkbox variant="${variant}" label="Checkbox label" />`,
                                `checkbox-${variant}`
                              )
                            }
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                          >
                            {copiedCode === `checkbox-${variant}` ? (
                              <Check className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-400" />
                            )}
                          </button>
                        </div>
                        <Checkbox
                          variant={variant}
                          label={`${variant.charAt(0).toUpperCase() + variant.slice(1)} checkbox`}
                          description={`Checkbox with ${variant} styling`}
                          checked={checkboxes[variant]}
                          onChange={e =>
                            setCheckboxes(prev => ({
                              ...prev,
                              [variant]: e.target.checked,
                            }))
                          }
                        />
                      </CardContent>
                    </Card>
                  )
                )}
              </div>
            </div>

            {/* Checkbox States */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                States
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card variant="default">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-gray-900 mb-4">
                      Normal States
                    </h4>
                    <div className="space-y-3">
                      <Checkbox label="Unchecked" checked={false} readOnly />
                      <Checkbox label="Checked" checked={true} readOnly />
                      <Checkbox label="Disabled" disabled checked={false} />
                      <Checkbox
                        label="Disabled Checked"
                        disabled
                        checked={true}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card variant="default">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-gray-900 mb-4">
                      Special States
                    </h4>
                    <div className="space-y-3">
                      <Checkbox
                        label="Indeterminate"
                        indeterminate
                        checked={checkboxes.indeterminate}
                        onChange={e =>
                          setCheckboxes(prev => ({
                            ...prev,
                            indeterminate: e.target.checked,
                          }))
                        }
                      />
                      <Checkbox
                        label="Error State"
                        error
                        checked={checkboxes.error}
                        onChange={e =>
                          setCheckboxes(prev => ({
                            ...prev,
                            error: e.target.checked,
                          }))
                        }
                      />
                      <Checkbox
                        label="With Description"
                        description="This checkbox has additional description text"
                        checked={true}
                        readOnly
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card variant="default">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-gray-900 mb-4">
                      Interactive Example
                    </h4>
                    <div className="space-y-3">
                      <Checkbox
                        label="Terms and Conditions"
                        description="I agree to the terms and conditions"
                      />
                      <Checkbox
                        label="Newsletter"
                        description="Subscribe to our newsletter"
                      />
                      <Checkbox
                        label="Marketing Emails"
                        description="Receive promotional emails"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Checkbox Group Example */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Usage Examples
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card variant="default">
                  <CardContent className="p-6">
                    <h4 className="font-medium text-gray-900 mb-4">
                      Preferences Form
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="text-sm font-medium text-gray-700 mb-2">
                          Notification Settings
                        </h5>
                        <div className="space-y-2">
                          <Checkbox
                            label="Email notifications"
                            description="Receive updates via email"
                            size="sm"
                          />
                          <Checkbox
                            label="Push notifications"
                            description="Get push notifications on your device"
                            size="sm"
                          />
                          <Checkbox
                            label="SMS notifications"
                            description="Receive text message updates"
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card variant="default">
                  <CardContent className="p-6">
                    <h4 className="font-medium text-gray-900 mb-4">
                      Feature Selection
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="text-sm font-medium text-gray-700 mb-2">
                          Available Features
                        </h5>
                        <div className="space-y-2">
                          <Checkbox
                            label="Dark mode"
                            description="Use dark theme"
                            variant="glass"
                            size="sm"
                          />
                          <Checkbox
                            label="Auto-save"
                            description="Automatically save changes"
                            variant="neo"
                            size="sm"
                          />
                          <Checkbox
                            label="Advanced features"
                            description="Enable experimental features"
                            variant="skeuo"
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-20 pt-12 border-t border-gray-200"
        >
          <p className="text-gray-600">
            All components are built with TypeScript, Tailwind CSS, and Framer
            Motion for smooth animations.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
