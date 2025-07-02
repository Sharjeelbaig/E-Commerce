import { useState } from 'react'
import { motion } from 'framer-motion'
import { Palette, Code } from '@/components/icons'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import {
  ComponentSectionWrapper,
  ButtonSection,
  CardSection,
  InputSection,
  AlertSection,
} from '@/components/demo'
import {
  COMPONENT_VARIANTS,
  DESIGN_VARIANTS,
  SIZE_VARIANTS,
} from '@/constants/components'

export function ComponentsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const { copyToClipboard } = useCopyToClipboard(setCopiedCode)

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
          <ComponentSectionWrapper
            title="Buttons"
            description="Interactive button components with various styles and sizes."
            delay={0.1}
          >
            <ButtonSection
              variants={COMPONENT_VARIANTS.button}
              sizes={SIZE_VARIANTS.standard}
              onCopy={copyToClipboard}
              copiedCode={copiedCode}
            />
          </ComponentSectionWrapper>

          {/* Cards Section */}
          <ComponentSectionWrapper
            title="Cards"
            description="Flexible containers for displaying content with various styling options."
            delay={0.2}
          >
            <CardSection
              variants={COMPONENT_VARIANTS.card}
              onCopy={copyToClipboard}
              copiedCode={copiedCode}
            />
          </ComponentSectionWrapper>

          {/* Inputs Section */}
          <ComponentSectionWrapper
            title="Inputs"
            description="Form input components with different visual styles and states."
            delay={0.3}
          >
            <InputSection
              variants={COMPONENT_VARIANTS.input}
              onCopy={copyToClipboard}
              copiedCode={copiedCode}
            />
          </ComponentSectionWrapper>

          {/* Usage Example */}
          <ComponentSectionWrapper
            title="Usage Example"
            description="A complete form showcasing different components working together."
            delay={0.4}
          >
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
          </ComponentSectionWrapper>

          {/* Alert Section */}
          <ComponentSectionWrapper
            title="Alerts"
            description="Display important messages and notifications with various styles and variants."
            delay={0.5}
          >
            <AlertSection
              variants={COMPONENT_VARIANTS.alert}
              designs={DESIGN_VARIANTS}
              onCopy={copyToClipboard}
              copiedCode={copiedCode}
            />
          </ComponentSectionWrapper>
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
