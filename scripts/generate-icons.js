#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Common icons from react-icons/ri
const commonIcons = [
  'Home', 'User', 'Settings', 'Search', 'Menu', 'X', 'ChevronDown',
  'ChevronUp', 'ChevronLeft', 'ChevronRight', 'Plus', 'Minus', 'Edit',
  'Trash2', 'Save', 'Download', 'Upload', 'Eye', 'EyeOff', 'Heart',
  'Star', 'Share', 'Copy', 'Check', 'AlertCircle', 'Info', 'HelpCircle',
  'Mail', 'Phone', 'MapPin', 'Calendar', 'Clock', 'Bell', 'Lock',
  'Unlock', 'Shield', 'Key', 'Database', 'Server', 'Globe', 'Wifi',
  'Bluetooth', 'Battery', 'Volume2', 'VolumeX', 'Play', 'Pause',
  'Square', 'SkipBack', 'SkipForward', 'Repeat', 'Shuffle'
]

const iconsDir = path.join(__dirname, '..', 'src', 'components', 'icons')
const indexFile = path.join(iconsDir, 'index.ts')

// Create icons directory if it doesn't exist
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true })
}

// Generate index file with all icon exports
const indexContent = `// Auto-generated icon exports
// Run 'npm run generate-icons' to regenerate this file

export {
${commonIcons.map(icon => `  ${icon},`).join('\n')}
} from 'react-icons/ri'

// Custom icon wrapper for consistent styling
import { LucideProps } from 'react-icons/ri'
import { clsx } from 'clsx'

interface IconProps extends LucideProps {
  variant?: 'default' | 'muted' | 'primary' | 'success' | 'warning' | 'error'
}

export function Icon({ className, variant = 'default', ...props }: IconProps) {
  const variants = {
    default: 'text-gray-600',
    muted: 'text-gray-400',
    primary: 'text-primary-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600',
  }

  return (
    <div className={clsx(variants[variant], className)} {...props} />
  )
}
`

// Write index file
fs.writeFileSync(indexFile, indexContent)

console.log(`✅ Icon exports generated successfully!`)
console.log(`📁 Location: src/components/icons/index.ts`)
console.log(`📄 Generated exports for ${commonIcons.length} common icons`)
console.log(`\n🚀 Import icons with:`)
console.log(`   import { Home, User, Settings } from '@components/icons'`)
console.log(`   import { Icon } from '@components/icons' // For styled wrapper`)
console.log(`\n📝 Available variants for Icon component:`)
console.log(`   - default (gray-600)`)
console.log(`   - muted (gray-400)`)
console.log(`   - primary (primary-600)`)
console.log(`   - success (green-600)`)
console.log(`   - warning (yellow-600)`)
console.log(`   - error (red-600)`)