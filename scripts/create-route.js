#!/usr/bin/env node

/**
 * Create Route with Layout Script
 * 
 * This script generates new pages with predefined layouts:
 * - Asks for a route name
 * - Presents all available layouts from LayoutPage.tsx
 * - Generates a new page component with the selected layout
 * - Properly imports necessary components based on the layout
 * 
 * Usage: 
 *   npm run create-route <RouteName>                     # Interactive layout selection
 *   npm run create-route <RouteName> <layout-name>       # Direct layout selection by name
 *   npm run create-route <RouteName> <layout-number>     # Direct layout selection by number
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import readline from 'readline'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const LAYOUT_CODE = {
    'split-screen': `<Div className="flex h-screen overflow-hidden">
  <Div className="w-1/2 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Left Panel
  </Div>
  <Div className="w-1/2 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
    Right Panel
  </Div>
</Div>`,

    'sidebar-content': `<Div className="flex h-screen overflow-hidden">
  <Div className="w-1/4 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Sidebar
  </Div>
  <Div className="w-3/4 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
    Main Content
  </Div>
</Div>`,

    'header-content': `<Div className="flex flex-col h-screen overflow-hidden">
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Header
  </Div>
  <Div className="flex-1 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
    Content
  </Div>
</Div>`,

    'dashboard': `<Div className="flex flex-col h-screen overflow-hidden">
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Header
  </Div>
  <Div className="flex-1 flex">
    <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
      Sidebar
    </Div>
    <Div className="w-4/5 grid grid-cols-2 gap-4 p-4 bg-gray-300">
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 1</Div>
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 2</Div>
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 3</Div>
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 4</Div>
    </Div>
  </Div>
</Div>`,

    'holy-grail': `<Div className="flex flex-col h-screen overflow-hidden">
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Header
  </Div>
  <Div className="flex-1 flex">
    <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
      Sidebar
    </Div>
    <Div className="w-3/5 flex items-center justify-center bg-gray-300 text-gray-700 font-medium">
      Main Content
    </Div>
    <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
      Aside
    </Div>
  </Div>
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Footer
  </Div>
</Div>`,

    'card-grid': `<motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex h-screen overflow-hidden"
      >
        <Div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
  {Array.from({ length: 6 }).map((_, i) => (
    <Div key={i} className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
      Card {i + 1}
    </Div>
  ))}
</Div>
      </motion.div>`,

    'masonry': `<motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex h-screen overflow-hidden"
      >
        <Div className="grid grid-cols-3 gap-4 p-4">
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center row-span-2">
    Tall Card
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
    Card 2
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
    Card 3
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center col-span-2">
    Wide Card
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
    Card 5
  </Div>
</Div>
      </motion.div>`,

    'form': `<motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen justify-center items-center flex bg-gray-50 px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="w-full max-w-md"
      >
        <form className="w-full p-8 bg-white rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            \${routeName} Form
          </h2>
          <Div className="space-y-6">
            <Div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <Input
                type="text"
                placeholder="Enter your name"
                className="w-full"
              />
            </Div>
            <Div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter your email"
                className="w-full"
              />
            </Div>
            <Div className="flex justify-end pt-4">
              <Button
                type="button"
                variant="secondary"
                className="px-5"
              >
                Cancel
              </Button>
              <Div className="w-4"></Div>
              <Button
                type="submit"
                className="px-5"
              >
                Submit
              </Button>
            </Div>
          </Div>
        </form>
      </motion.div>
    </motion.div>`,

    'mobile-first': `<Div className="flex flex-col md:flex-row h-screen">
  <Div className="md:w-1/3 p-4 bg-gray-100">
    <Avatar size="lg" variant="circle" className="mb-2" />
    <Skeleton variant="text" width="75%" className="mb-2" />
    <Skeleton variant="text" width="50%" />
  </Div>
  <Div className="flex-1 p-4 bg-white">
    <Skeleton variant="rounded" height="1.25rem" width="100%" className="mb-4" />
    <Div className="space-y-2">
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="75%" />
    </Div>
    <Div className="mt-6 flex flex-col sm:flex-row sm:justify-end space-y-2 sm:space-y-0 sm:space-x-2">
      <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
      <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
    </Div>
  </Div>
</Div>`
};

// Map of required imports for each layout
const LAYOUT_IMPORTS = {
  'split-screen': ['Div'],
  'sidebar-content': ['Div'],
  'header-content': ['Div'],
  'dashboard': ['Div'],
  'holy-grail': ['Div'],
  'card-grid': ['Div'],
  'masonry': ['Div'],
  'form': ['Div', 'Input', 'Button'],
  'mobile-first': ['Div', 'Avatar', 'Skeleton']
};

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

// Function to display available layouts
function displayAvailableLayouts() {
  console.log('\n📝 Available Layouts:\n');
  
  Object.entries(LAYOUT_CODE).forEach(([key], index) => {
    console.log(`${index + 1}. ${key}`);
  });
}

// Function to display layouts and prompt for selection
function promptLayoutSelection() {
  displayAvailableLayouts();
  
  rl.question('\nChoose a layout (enter number or name): ', (answer) => {
    // Check if the input is a number
    const layoutIndex = parseInt(answer);
    let layoutKey;
    
    if (!isNaN(layoutIndex) && layoutIndex > 0 && layoutIndex <= Object.keys(LAYOUT_CODE).length) {
      // User entered a number, get the corresponding key
      layoutKey = Object.keys(LAYOUT_CODE)[layoutIndex - 1];
    } else {
      // User might have entered a key directly
      layoutKey = answer.trim().toLowerCase();
    }
    
    // Check if the layout exists
    if (!LAYOUT_CODE[layoutKey]) {
      console.error(`❌ Invalid layout selection: ${answer}`);
      promptLayoutSelection();
      return;
    }
    
    createRoutePage(layoutKey);
  });
}

// Function to generate component imports based on layout
function generateImports(layoutKey) {
  const requiredComponents = LAYOUT_IMPORTS[layoutKey] || ['Div'];
  
  let imports = `import { motion } from "framer-motion";\n`;
  
  // Create a Set to avoid duplicate imports
  const uniqueComponents = new Set(requiredComponents);
  
  // Generate import for each unique component
  uniqueComponents.forEach(comp => {
    imports += `import { ${comp} } from "@components/ui/${comp}";\n`;
  });
  
  return imports;
}

// Function to create the page with selected layout
function createRoutePage(layoutKey) {
  const pageName = `${routeName}Page`;
  const pageFile = path.join(__dirname, '..', 'src', 'pages', `${pageName}.tsx`);
  
  // Check if page already exists
  if (fs.existsSync(pageFile)) {
    console.error(`❌ Page ${pageName} already exists`);
    rl.close();
    process.exit(1);
  }
  
  // Generate imports based on the selected layout
  const imports = generateImports(layoutKey);
  
  let pageTemplate;
  
  if (layoutKey === 'form') {
    // Form layout includes its own motion wrapper, so use it directly
    // Replace ${routeName} placeholder with actual routeName
    const formCode = LAYOUT_CODE[layoutKey].replace('${routeName}', routeName);
    
    pageTemplate = `${imports}
export function ${pageName}() {
  return (
    ${formCode}
  )
}
`;
  } else if (layoutKey === 'card-grid' || layoutKey === 'masonry') {
    // Card grid and masonry layouts have their own special motion wrapper
    pageTemplate = `${imports}
export function ${pageName}() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      ${LAYOUT_CODE[layoutKey]}
    </motion.div>
  )
}
`;
  } else {
    // Standard template for other layouts
    pageTemplate = `${imports}
export function ${pageName}() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        ${LAYOUT_CODE[layoutKey]}
      </motion.div>
    </motion.div>
  )
}
`;
  }

  try {
    // Write page file
    fs.writeFileSync(pageFile, pageTemplate);
    
    // Update pages index file to export the new page
    const pagesIndexPath = path.join(__dirname, '..', 'src', 'pages', 'index.ts');
    
    // Read existing index file
    let indexContent = '';
    try {
      indexContent = fs.readFileSync(pagesIndexPath, 'utf8');
    } catch (error) {
      console.warn('⚠️ Could not read pages index file. Creating a new one.');
    }
    
    // Add export for the new page if not already present
    if (!indexContent.includes(`export { ${pageName} }`)) {
      indexContent += `export { ${pageName} } from './${pageName}'\n`;
      fs.writeFileSync(pagesIndexPath, indexContent);
    }
    
    console.log(`\n✅ Route ${routeName} created successfully with "${layoutKey}" layout!`);
    console.log(`📁 Location: src/pages/${pageName}.tsx`);
    console.log(`\n📝 Next steps:`);
    console.log(`1. Add the route to your App.tsx:`);
    console.log(`   import { ${pageName} } from "@pages/${pageName}"`);
    console.log(`   <Route path="/${routeName.toLowerCase()}" element={<${pageName} />} />`);
    console.log(`2. Add navigation link to your Header component`);
    console.log(`\n🚀 Import with: import { ${pageName} } from "@pages"`);
    
    rl.close();
  } catch (error) {
    console.error(`❌ Error creating route: ${error.message}`);
    rl.close();
    process.exit(1);
  }
}

// Main execution flow
function main() {
  console.log('🚀 Create Route with Layout Tool');
  console.log('===============================');
  
  const layoutArg = process.argv[3];
  
  if (!routeName) {
    rl.question('Enter route name (PascalCase): ', (answer) => {
      routeName = answer.trim();
      
      if (!validateRouteName(routeName)) {
        console.error('❌ Route name must start with uppercase letter and contain only letters and numbers');
        rl.close();
        process.exit(1);
      }
      
      // If layout is already specified, use it directly
      if (layoutArg) {
        processLayoutArg(layoutArg);
      } else {
        promptLayoutSelection();
      }
    });
  } else {
    if (!validateRouteName(routeName)) {
      console.error('❌ Route name must start with uppercase letter and contain only letters and numbers');
      process.exit(1);
    }
    
    // If layout is already specified, use it directly
    if (layoutArg) {
      processLayoutArg(layoutArg);
    } else {
      promptLayoutSelection();
    }
  }
}

// Function to process layout argument
function processLayoutArg(layoutArg) {
  // Check if the input is a number
  const layoutIndex = parseInt(layoutArg);
  let layoutKey;
  
  if (!isNaN(layoutIndex) && layoutIndex > 0 && layoutIndex <= Object.keys(LAYOUT_CODE).length) {
    // User entered a number, get the corresponding key
    layoutKey = Object.keys(LAYOUT_CODE)[layoutIndex - 1];
  } else {
    // User might have entered a key directly
    layoutKey = layoutArg.trim().toLowerCase();
  }
  
  // Check if the layout exists
  if (!LAYOUT_CODE[layoutKey]) {
    console.error(`❌ Invalid layout selection: ${layoutArg}`);
    console.log('\nAvailable layouts:');
    displayAvailableLayouts();
    rl.close();
    process.exit(1);
  }
  
  createRoutePage(layoutKey);
}

// Start the script
main();