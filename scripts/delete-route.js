#!/usr/bin/env node

/**
 * Delete Route Script
 * 
 * This script removes pages and cleans up related imports and exports:
 * - Asks for confirmation before deletion
 * - Removes the page component file
 * - Removes the export from pages/index.ts
 * - Provides instructions for manual cleanup in App.tsx and Header.tsx
 * 
 * Usage: 
 *   npm run delete-route <RouteName>     # Delete specific route
 *   npm run delete-route                 # Interactive mode - list all routes
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import readline from 'readline'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let routeName = process.argv[2];

// Function to validate route name
function validateRouteName(name) {
  return /^[A-Z][a-zA-Z0-9]*$/.test(name);
}

// Function to get all existing pages
function getExistingPages() {
  const pagesDir = path.join(__dirname, '..', 'src', 'pages');
  
  if (!fs.existsSync(pagesDir)) {
    return [];
  }
  
  const files = fs.readdirSync(pagesDir);
  const pages = files
    .filter(file => file.endsWith('.tsx') && file !== 'index.ts')
    .map(file => file.replace('.tsx', ''))
    .filter(page => page !== 'index'); // Exclude index file
  
  return pages;
}

// Function to display existing pages
function displayExistingPages() {
  const pages = getExistingPages();
  
  if (pages.length === 0) {
    console.log('\n📄 No custom pages found to delete.');
    return false;
  }
  
  console.log('\n📄 Existing Pages:\n');
  
  pages.forEach((page, index) => {
    // Convert from PascalCase to readable format
    const readableName = page.replace(/([A-Z])/g, ' $1').trim();
    console.log(`${index + 1}. ${page} (${readableName})`);
  });
  
  return true;
}

// Function to prompt for page selection
function promptPageSelection() {
  const pages = getExistingPages();
  
  if (!displayExistingPages()) {
    rl.close();
    process.exit(0);
  }
  
  rl.question('\nChoose a page to delete (enter number or name): ', (answer) => {
    // Check if the input is a number
    const pageIndex = parseInt(answer);
    let pageName;
    
    if (!isNaN(pageIndex) && pageIndex > 0 && pageIndex <= pages.length) {
      // User entered a number, get the corresponding page
      pageName = pages[pageIndex - 1];
    } else {
      // User might have entered a name directly
      pageName = answer.trim();
      // Try to find exact match or match with 'Page' suffix
      if (!pages.includes(pageName) && !pages.includes(pageName + 'Page')) {
        if (pages.includes(pageName.replace('Page', ''))) {
          pageName = pageName.replace('Page', '');
        } else if (pages.includes(pageName + 'Page')) {
          pageName = pageName + 'Page';
        }
      }
    }
    
    // Check if the page exists
    if (!pages.includes(pageName)) {
      console.error(`❌ Page not found: ${answer}`);
      promptPageSelection();
      return;
    }
    
    // Extract route name (remove 'Page' suffix if present)
    const extractedRouteName = pageName.endsWith('Page') ? 
      pageName.slice(0, -4) : pageName;
    
    confirmDeletion(extractedRouteName, pageName);
  });
}

// Function to confirm deletion
function confirmDeletion(routeName, pageName) {
  console.log(`\n⚠️  You are about to delete the "${routeName}" route (${pageName})`);
  console.log('This action cannot be undone!');
  
  rl.question('\nAre you sure you want to continue? (y/N): ', (answer) => {
    if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
      deleteRoute(routeName, pageName);
    } else {
      console.log('❌ Deletion cancelled.');
      rl.close();
    }
  });
}

// Function to remove export from pages/index.ts
function removeFromPagesIndex(pageName) {
  const pagesIndexPath = path.join(__dirname, '..', 'src', 'pages', 'index.ts');
  
  if (!fs.existsSync(pagesIndexPath)) {
    console.warn('⚠️ Pages index file not found. Skipping index update.');
    return;
  }
  
  try {
    let indexContent = fs.readFileSync(pagesIndexPath, 'utf8');
    
    // Remove the export line for this page
    const exportPattern = new RegExp(`export\\s*{\\s*${pageName}\\s*}\\s*from\\s*['"]\\.\\/${pageName}['"]\\s*\\n?`, 'g');
    const updatedContent = indexContent.replace(exportPattern, '');
    
    // Also try alternative export patterns
    const altPattern = new RegExp(`export\\s*{\\s*${pageName}\\s*}\\s*from\\s*['"]\\.\\/${pageName}\\.tsx['"]\\s*\\n?`, 'g');
    const finalContent = updatedContent.replace(altPattern, '');
    
    if (finalContent !== indexContent) {
      fs.writeFileSync(pagesIndexPath, finalContent);
      console.log('✅ Removed export from pages/index.ts');
    } else {
      console.warn('⚠️ Export not found in pages/index.ts (might have been manually removed)');
    }
  } catch (error) {
    console.warn(`⚠️ Error updating pages/index.ts: ${error.message}`);
  }
}

// Function to check if route is used in App.tsx
function checkAppUsage(pageName) {
  const appPath = path.join(__dirname, '..', 'src', 'App.tsx');
  
  if (!fs.existsSync(appPath)) {
    return false;
  }
  
  try {
    const appContent = fs.readFileSync(appPath, 'utf8');
    return appContent.includes(pageName);
  } catch (error) {
    console.warn(`⚠️ Error reading App.tsx: ${error.message}`);
    return false;
  }
}

// Function to check if route is used in Header.tsx
function checkHeaderUsage(routeName) {
  const headerPath = path.join(__dirname, '..', 'src', 'components', 'layout', 'Header.tsx');
  
  if (!fs.existsSync(headerPath)) {
    return false;
  }
  
  try {
    const headerContent = fs.readFileSync(headerPath, 'utf8');
    // Check for the route path in navigation
    const routePath = `/${routeName.toLowerCase()}`;
    return headerContent.includes(routePath);
  } catch (error) {
    console.warn(`⚠️ Error reading Header.tsx: ${error.message}`);
    return false;
  }
}

// Function to delete the route
function deleteRoute(routeName, pageName) {
  const pageFile = path.join(__dirname, '..', 'src', 'pages', `${pageName}.tsx`);
  
  // Check if page file exists
  if (!fs.existsSync(pageFile)) {
    console.error(`❌ Page file not found: ${pageName}.tsx`);
    rl.close();
    process.exit(1);
  }
  
  try {
    // Delete the page file
    fs.unlinkSync(pageFile);
    console.log(`✅ Deleted page file: src/pages/${pageName}.tsx`);
    
    // Remove export from pages/index.ts
    removeFromPagesIndex(pageName);
    
    // Check for usage in App.tsx and Header.tsx
    const usedInApp = checkAppUsage(pageName);
    const usedInHeader = checkHeaderUsage(routeName);
    
    console.log(`\n🎉 Route "${routeName}" deleted successfully!`);
    
    // Provide manual cleanup instructions
    if (usedInApp || usedInHeader) {
      console.log(`\n📝 Manual cleanup required:`);
      
      if (usedInApp) {
        console.log(`1. Remove from App.tsx:`);
        console.log(`   - Remove: import { ${pageName} } from '@pages/${pageName}'`);
        console.log(`   - Remove the corresponding <Route> element`);
      }
      
      if (usedInHeader) {
        console.log(`2. Remove from Header.tsx:`);
        console.log(`   - Remove navigation item for "/${routeName.toLowerCase()}"`);
        console.log(`   - Update the navigation array in Header component`);
      }
      
      console.log(`\n💡 Search for "${pageName}" or "${routeName}" in your codebase to find any remaining references.`);
    } else {
      console.log(`\n✨ No additional cleanup required - the route was not found in App.tsx or Header.tsx`);
    }
    
    rl.close();
  } catch (error) {
    console.error(`❌ Error deleting route: ${error.message}`);
    rl.close();
    process.exit(1);
  }
}

// Function to get route name from page name
function getRouteNameFromPageName(pageName) {
  return pageName.endsWith('Page') ? pageName.slice(0, -4) : pageName;
}

// Main execution flow
function main() {
  console.log('🗑️  Delete Route Tool');
  console.log('====================');
  
  if (!routeName) {
    // Interactive mode - show all available pages
    promptPageSelection();
  } else {
    // Direct mode - validate and delete specific route
    if (!validateRouteName(routeName)) {
      console.error('❌ Route name must start with uppercase letter and contain only letters and numbers');
      rl.close();
      process.exit(1);
    }
    
    // Convert route name to page name format
    const pageName = `${routeName}Page`;
    const pageFile = path.join(__dirname, '..', 'src', 'pages', `${pageName}.tsx`);
    
    if (!fs.existsSync(pageFile)) {
      console.error(`❌ Page file not found: ${pageName}.tsx`);
      console.log('\nAvailable pages:');
      
      if (!displayExistingPages()) {
        rl.close();
        process.exit(1);
      }
      
      rl.close();
      process.exit(1);
    }
    
    confirmDeletion(routeName, pageName);
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n❌ Operation cancelled.');
  rl.close();
  process.exit(0);
});

// Start the script
main();