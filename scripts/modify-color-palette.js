#!/usr/bin/env node

/**
 * Color Palette Modification Script
 * 
 * This script allows changing the project's color theme by:
 * - Offering a selection of predefined palettes
 * - Updating Tailwind config with the selected palette
 * 
 * Usage: npm run modify-color-palette
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import readline from 'readline'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Define the path to tailwind config
const tailwindConfigPath = path.join(__dirname, '..', 'tailwind.config.js')

// Predefined color palettes
const COLOR_PALETTES = {
  default: {
    name: 'Default Blue',
    colors: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554',
    }
  },
  forest: {
    name: 'Forest Green',
    colors: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
      950: '#052e16',
    }
  },
  sunset: {
    name: 'Sunset Orange',
    colors: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#f97316',
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12',
      950: '#431407',
    }
  },
  lavender: {
    name: 'Lavender Purple',
    colors: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#a855f7',
      600: '#9333ea',
      700: '#7e22ce',
      800: '#6b21a8',
      900: '#581c87',
      950: '#3b0764',
    }
  },
  ruby: {
    name: 'Ruby Red',
    colors: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
      950: '#450a0a',
    }
  },
  ocean: {
    name: 'Ocean Teal',
    colors: {
      50: '#f0fdfa',
      100: '#ccfbf1',
      200: '#99f6e4',
      300: '#5eead4',
      400: '#2dd4bf',
      500: '#14b8a6',
      600: '#0d9488',
      700: '#0f766e',
      800: '#115e59',
      900: '#134e4a',
      950: '#042f2e',
    }
  }
}

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

// Function to display available palettes
function displayPalettes() {
  console.log('\n🎨 Available Color Palettes:\n')
  
  Object.entries(COLOR_PALETTES).forEach(([key, palette], index) => {
    console.log(`${index + 1}. ${palette.name} (${key})`)
  })
  
  console.log('\n')
}

// Function to update the tailwind config
function updateTailwindConfig(paletteKey) {
  // Read the tailwind config file
  let tailwindConfig = fs.readFileSync(tailwindConfigPath, 'utf8')
  
  // Get the selected palette
  const selectedPalette = COLOR_PALETTES[paletteKey]
  
  if (!selectedPalette) {
    console.error(`❌ Invalid palette key: ${paletteKey}`)
    return false
  }
  
  // Convert the palette to a string format for the config
  let paletteString = 'primary: {\n'
  Object.entries(selectedPalette.colors).forEach(([shade, color]) => {
    paletteString += `          ${shade}: '${color}',\n`
  })
  paletteString += '        },'
  
  // Replace the primary colors in the config
  // Using regex to find and replace the primary colors section
  const primaryColorsRegex = /primary: {\s*?50:[^}]+?},/s
  const updatedConfig = tailwindConfig.replace(primaryColorsRegex, paletteString)
  
  // Write the updated config back to the file
  try {
    fs.writeFileSync(tailwindConfigPath, updatedConfig)
    return true
  } catch (error) {
    console.error('❌ Error updating tailwind config:', error.message)
    return false
  }
}

// Main function
function main() {
  console.log('🎨 Color Palette Modification Tool')
  console.log('=================================')
  console.log('This tool will change your project\'s primary color palette.')
  
  displayPalettes()
  
  rl.question('Enter the number or key of the palette you want to use: ', (answer) => {
    // Check if the input is a number
    const paletteIndex = parseInt(answer)
    let paletteKey
    
    if (!isNaN(paletteIndex) && paletteIndex > 0 && paletteIndex <= Object.keys(COLOR_PALETTES).length) {
      // User entered a number, get the corresponding key
      paletteKey = Object.keys(COLOR_PALETTES)[paletteIndex - 1]
    } else {
      // User might have entered a key directly
      paletteKey = answer.toLowerCase().trim()
    }
    
    // Check if the palette exists
    if (!COLOR_PALETTES[paletteKey]) {
      console.error(`❌ Invalid selection: ${answer}`)
      rl.close()
      return
    }
    
    console.log(`\n🔄 Applying ${COLOR_PALETTES[paletteKey].name} palette...`)
    
    if (updateTailwindConfig(paletteKey)) {
      console.log(`✅ Color palette successfully updated to ${COLOR_PALETTES[paletteKey].name}!`)
      console.log('\n👉 Next steps:')
      console.log('   1. Restart your development server if it\'s running')
      console.log('   2. Refresh your browser to see the changes')
    } else {
      console.log('❌ Failed to update color palette.')
    }
    
    rl.close()
  })
}

// Run the main function
main()