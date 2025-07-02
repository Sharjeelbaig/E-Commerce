#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const hookName = process.argv[2]

if (!hookName) {
  console.error('❌ Please provide a hook name')
  console.log('Usage: npm run create-hook <hookName>')
  process.exit(1)
}

// Validate hook name
if (!/^use[A-Z][a-zA-Z0-9]*$/.test(hookName)) {
  console.error('❌ Hook name must start with "use" followed by uppercase letter')
  process.exit(1)
}

const hookFile = path.join(__dirname, '..', 'src', 'hooks', `${hookName}.ts`)
const testFile = path.join(__dirname, '..', 'src', 'hooks', `${hookName}.test.ts`)

// Check if hook already exists
if (fs.existsSync(hookFile)) {
  console.error(`❌ Hook ${hookName} already exists`)
  process.exit(1)
}

// Hook template
const hookTemplate = `import { useState, useEffect } from 'react'

export function ${hookName}() {
  const [value, setValue] = useState<string>('')

  useEffect(() => {
    // Add your effect logic here
  }, [])

  return {
    value,
    setValue,
  }
}
`

// Test template
const testTemplate = `import { renderHook, act } from '@testing-library/react'
import { ${hookName} } from './${hookName}'

describe('${hookName}', () => {
  it('should initialize with default value', () => {
    const { result } = renderHook(() => ${hookName}())
    
    expect(result.current.value).toBe('')
  })

  it('should update value', () => {
    const { result } = renderHook(() => ${hookName}())
    
    act(() => {
      result.current.setValue('test')
    })
    
    expect(result.current.value).toBe('test')
  })
})
`

// Write files
fs.writeFileSync(hookFile, hookTemplate)
fs.writeFileSync(testFile, testTemplate)

console.log(`✅ Hook ${hookName} created successfully!`)
console.log(`📁 Location: src/hooks/${hookName}.ts`)
console.log(`📄 Files created:`)
console.log(`   - ${hookName}.ts`)
console.log(`   - ${hookName}.test.ts`)
console.log(`\n🚀 Import with: import { ${hookName} } from '@hooks/${hookName}'`)