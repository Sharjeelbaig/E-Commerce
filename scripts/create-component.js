#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const componentName = process.argv[2]

if (!componentName) {
  console.error('❌ Please provide a component name')
  console.log('Usage: npm run create-component <ComponentName>')
  process.exit(1)
}

// Validate component name
if (!/^[A-Z][a-zA-Z0-9]*$/.test(componentName)) {
  console.error('❌ Component name must start with uppercase letter and contain only letters and numbers')
  process.exit(1)
}

const componentDir = path.join(__dirname, '..', 'src', 'components', 'others', componentName)
const componentFile = path.join(componentDir, `${componentName}.tsx`)
const indexFile = path.join(componentDir, 'index.ts')
const testFile = path.join(componentDir, `${componentName}.test.tsx`)

// Check if component already exists
if (fs.existsSync(componentDir)) {
  console.error(`❌ Component ${componentName} already exists`)
  process.exit(1)
}

// Create component directory
fs.mkdirSync(componentDir, { recursive: true })

// Component template
const componentTemplate = `import { HTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'

interface ${componentName}Props extends HTMLAttributes<HTMLDivElement> {
  // Add your props here
}

export const ${componentName} = forwardRef<HTMLDivElement, ${componentName}Props>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          // Add your default classes here
          'p-4',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

${componentName}.displayName = '${componentName}'
`

// Index template
const indexTemplate = `export { ${componentName} } from './${componentName}'
`

// Test template
const testTemplate = `import { render, screen } from '@testing-library/react'
import { ${componentName} } from './${componentName}'

describe('${componentName}', () => {
  it('renders correctly', () => {
    render(<${componentName}>Test content</${componentName}>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<${componentName} className="custom-class">Test</${componentName}>)
    expect(screen.getByText('Test')).toHaveClass('custom-class')
  })
})
`

// Write files
fs.writeFileSync(componentFile, componentTemplate)
fs.writeFileSync(indexFile, indexTemplate)
fs.writeFileSync(testFile, testTemplate)

console.log(`✅ Component ${componentName} created successfully!`)
console.log(`📁 Location: src/components/others/${componentName}/`)
console.log(`📄 Files created:`)
console.log(`   - ${componentName}.tsx`)
console.log(`   - index.ts`)
console.log(`   - ${componentName}.test.tsx`)
console.log(`\n🚀 Import with: import { ${componentName} } from '@components/others/${componentName}'`)