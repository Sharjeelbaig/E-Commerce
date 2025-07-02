#!/usr/bin/env node

/**
 * Clean Project Script
 * 
 * (comments unchanged)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// For __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ANSI color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m'
};

function log(message, color = 'white') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(step, message) {
  log(`${step}. ${message}`, 'cyan');
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green');
}

function logWarning(message) {
  log(`⚠️  ${message}`, 'yellow');
}

function logError(message) {
  log(`❌ ${message}`, 'red');
}

// Helper function to safely write files
function writeFileIfExists(filePath, content) {
  try {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  } catch (error) {
    logError(`Failed to write ${filePath}: ${error.message}`);
    return false;
  }
}

// Helper function to safely read files
function readFileIfExists(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    logWarning(`Could not read ${filePath}: ${error.message}`);
    return null;
  }
}

// Helper function to remove files
function removeFileIfExists(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      logSuccess(`Removed ${path.basename(filePath)}`);
      return true;
    }
    return false;
  } catch (error) {
    logError(`Failed to remove ${filePath}: ${error.message}`);
    return false;
  }
}

function cleanPackageJson() {
  const packageJsonPath = path.join(process.cwd(), 'package.json');
  const content = readFileIfExists(packageJsonPath);
  
  if (!content) return;

  try {
    const packageJson = JSON.parse(content);
    
    // Update basic info to be generic
    packageJson.name = "react-project-starter";
    packageJson.description = "A clean React project starter with modern development practices";
    packageJson.version = "1.0.0";
    
    // Remove specific keywords if they exist
    if (packageJson.keywords) {
      packageJson.keywords = ["react", "typescript", "vite", "tailwindcss", "starter"];
    }
    
    // Clean author info
    delete packageJson.author;
    delete packageJson.repository;
    delete packageJson.homepage;
    delete packageJson.bugs;
    
    writeFileIfExists(packageJsonPath, JSON.stringify(packageJson, null, 2));
    logSuccess('Cleaned package.json');
  } catch (error) {
    logError(`Failed to parse package.json: ${error.message}`);
  }
}

function cleanAppTsx() {
  const appPath = path.join(process.cwd(), 'src', 'App.tsx');
  const content = readFileIfExists(appPath);
  
  if (!content) return;

  const cleanContent = `import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Layout } from '@components/layout/Layout'
import { HomePage } from '@pages/HomePage'
import { NotFoundPage } from '@pages/NotFoundPage'
import { ErrorBoundary } from '@components/common/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <Layout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route
              path="/"
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <HomePage />
                </motion.div>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </ErrorBoundary>
  )
}

export default App
`;

  writeFileIfExists(appPath, cleanContent);
  logSuccess('Cleaned App.tsx - removed demo routes');
}

function cleanHomePage() {
  const homePagePath = path.join(process.cwd(), 'src', 'pages', 'HomePage.tsx');
  const content = readFileIfExists(homePagePath);
  
  if (!content) return;

  const cleanContent = `import { motion } from 'framer-motion'

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to Your
              <span className="text-primary-600 block">New Project</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-balance">
              This is a clean React starter with modern development tools and practices.
              Start building your next amazing project!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Your project foundation is set up with TypeScript, Tailwind CSS, 
              React Router, and many other modern tools. Start customizing this 
              page to match your vision.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Next Steps:
              </h3>
              <ul className="text-left text-gray-600 space-y-2">
                <li>• Customize this home page content</li>
                <li>• Add your own routes and pages</li>
                <li>• Modify the header navigation</li>
                <li>• Update colors and styling</li>
                <li>• Add your business logic</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
`;

  writeFileIfExists(homePagePath, cleanContent);
  logSuccess('Cleaned HomePage.tsx - removed demo content');
}

function cleanHeader() {
  const headerPath = path.join(process.cwd(), 'src', 'components', 'layout', 'Header.tsx');
  const content = readFileIfExists(headerPath);
  
  if (!content) return;

  const cleanContent = `import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home } from '@components/icons'
import { Button } from '@components/ui/Button'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    // Add your navigation items here
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-semibold text-gray-900">Your Project</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map(item => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={\`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors \${
                    isActive(item.href)
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }\`}
                >
                  <Icon size={16} />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-2">
              {navigation.map(item => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={\`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors \${
                      isActive(item.href)
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }\`}
                  >
                    <Icon size={16} />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
`;

  writeFileIfExists(headerPath, cleanContent);
  logSuccess('Cleaned Header.tsx - removed demo navigation');
}

function cleanIndexHtml() {
  const indexPath = path.join(process.cwd(), 'index.html');
  const content = readFileIfExists(indexPath);
  
  if (!content) return;

  const cleanContent = content
    .replace(/<title>.*<\/title>/, '<title>React Project Starter</title>')
    .replace(/React Boilerplate Pro/g, 'React Project Starter')
    .replace(/A comprehensive React boilerplate.*/g, 'A clean React project starter');

  writeFileIfExists(indexPath, cleanContent);
  logSuccess('Cleaned index.html');
}

function removeDemoFiles() {
  const filesToRemove = [
    // Demo/showcase specific files
    'src/pages/AboutPage.tsx',
    'src/pages/ComponentsPage.tsx',
    'src/pages/ComponentsPageOriginal.tsx', 
    'src/pages/ComponentsPageRefactored.tsx',
    'src/pages/LayoutPage.tsx',
    
    // Demo components
    'src/components/demo/ButtonShowcase.tsx',
    'src/components/demo/CodeExampleCard.tsx',
    'src/components/demo/ComponentSection.tsx',
    'src/components/demo/ComponentSectionWrapper.tsx',
    'src/components/demo/ComponentShowcase.test.tsx',
    'src/components/demo/ComponentShowcase.tsx',
    'src/components/demo/InputShowcase.tsx',
    'src/components/demo/SwitchShowcase.tsx',
    'src/components/demo/sections/AlertSection.tsx',
    'src/components/demo/sections/ButtonSection.tsx',
    'src/components/demo/sections/CardSection.tsx',
    'src/components/demo/sections/InputSection.tsx',
    
    // Constants with demo-specific content
    'src/constants/components.ts',
  ];

  let removedCount = 0;
  filesToRemove.forEach(relativePath => {
    const fullPath = path.join(process.cwd(), relativePath);
    if (removeFileIfExists(fullPath)) {
      removedCount++;
    }
  });

  // Remove empty demo directory
  const demoDir = path.join(process.cwd(), 'src', 'components', 'demo');
  try {
    if (fs.existsSync(demoDir)) {
      const sectionsDir = path.join(demoDir, 'sections');
      if (fs.existsSync(sectionsDir)) {
        fs.rmSync(sectionsDir, { recursive: true, force: true });
        logSuccess('Removed demo/sections directory');
      }
      
      // Check if demo directory is empty and remove it
      const remainingFiles = fs.readdirSync(demoDir);
      if (remainingFiles.length === 0) {
        fs.rmSync(demoDir, { recursive: true, force: true });
        logSuccess('Removed empty demo directory');
      }
    }
  } catch (error) {
    logWarning(`Could not remove demo directory: ${error.message}`);
  }

  logSuccess(`Removed ${removedCount} demo files`);
}

function updateDemoIndex() {
  const demoIndexPath = path.join(process.cwd(), 'src', 'components', 'demo', 'index.ts');
  removeFileIfExists(demoIndexPath);
}

function updatePagesIndex() {
  const pagesIndexPath = path.join(process.cwd(), 'src', 'pages', 'index.ts');
  const content = readFileIfExists(pagesIndexPath);
  
  if (!content) return;

  const cleanContent = `export { HomePage } from './HomePage'
export { NotFoundPage } from './NotFoundPage'
`;

  writeFileIfExists(pagesIndexPath, cleanContent);
  logSuccess('Updated pages index.ts');
}

function updateConstantsIndex() {
  const constantsIndexPath = path.join(process.cwd(), 'src', 'constants', 'index.ts');
  const content = readFileIfExists(constantsIndexPath);
  
  if (!content) return;

  // Remove components export since we're removing components.ts
  const cleanContent = content.replace(/export \* from '\.\/components'/g, '');
  
  if (cleanContent.trim()) {
    writeFileIfExists(constantsIndexPath, cleanContent);
  } else {
    // If the file is empty after cleaning, remove it
    removeFileIfExists(constantsIndexPath);
  }
  
  logSuccess('Updated constants index.ts');
}

function createCleanNotFoundPage() {
  const notFoundPath = path.join(process.cwd(), 'src', 'pages', 'NotFoundPage.tsx');
  const content = readFileIfExists(notFoundPath);
  
  if (!content) {
    // Create a simple 404 page if it doesn't exist
    const cleanContent = `import { Link } from 'react-router-dom'
import { Button } from '@components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link to="/">
          <Button>Go Home</Button>
        </Link>
      </div>
    </div>
  )
}
`;
    
    writeFileIfExists(notFoundPath, cleanContent);
    logSuccess('Created clean NotFoundPage.tsx');
  }
}

function updateReadme() {
  const readmePath = path.join(process.cwd(), 'README.md');
  
  const cleanReadme = `# React Project Starter

A clean, modern React project starter with TypeScript, Tailwind CSS, and essential development tools.

## Features

- ⚡ **Vite** - Fast build tool and development server
- 🔷 **TypeScript** - Type safety and better developer experience
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧭 **React Router** - Client-side routing
- 🎭 **Framer Motion** - Beautiful animations
- 🛠️ **Modern UI Components** - Pre-built, customizable components
- 🧪 **Vitest** - Fast unit testing
- 📦 **Pre-configured** - ESLint, Prettier, and more

## Quick Start

\`\`\`bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test
\`\`\`

## Project Structure

\`\`\`
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Card, etc.)
│   ├── layout/         # Layout components (Header, Footer, etc.)
│   ├── common/         # Common components (ErrorBoundary, etc.)
│   └── icons/          # Icon components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── services/           # API services and external integrations
├── store/              # State management (Zustand)
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
└── styles/             # Global styles
\`\`\`

## Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build
- \`npm run test\` - Run tests
- \`npm run test:ui\` - Run tests with UI
- \`npm run lint\` - Lint code
- \`npm run format\` - Format code with Prettier

## Customization

1. **Update branding**: Change the logo and title in \`Header.tsx\` and \`index.html\`
2. **Add pages**: Create new page components in \`src/pages/\` and add routes to \`App.tsx\`
3. **Modify theme**: Update Tailwind configuration in \`tailwind.config.js\`
4. **Add components**: Use the component creation script: \`npm run create-component\`

## Built With

- [React 18](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com/)
- [Vitest](https://vitest.dev/)

## License

MIT License - feel free to use this starter for any project!
`;

  writeFileIfExists(readmePath, cleanReadme);
  logSuccess('Created clean README.md');
}

// Main execution function
async function cleanProject() {
  log('\n🧹 Starting project cleanup...', 'bright');
  log('This will remove demo content and prepare a clean project foundation.\n', 'dim');

  try {
    logStep(1, 'Cleaning package.json');
    cleanPackageJson();

    logStep(2, 'Updating App.tsx routing');
    cleanAppTsx();

    logStep(3, 'Cleaning HomePage content');
    cleanHomePage();

    logStep(4, 'Updating Header navigation');
    cleanHeader();

    logStep(5, 'Cleaning index.html');
    cleanIndexHtml();

    logStep(6, 'Removing demo files');
    removeDemoFiles();

    logStep(7, 'Updating index files');
    updateDemoIndex();
    updatePagesIndex();
    updateConstantsIndex();

    logStep(8, 'Ensuring NotFoundPage exists');
    createCleanNotFoundPage();

    logStep(9, 'Creating clean README');
    updateReadme();

    log('\n🎉 Project cleanup completed successfully!', 'green');
    log('\nYour project is now ready for development. Next steps:', 'bright');
    log('1. Update the project name and branding in Header.tsx', 'dim');
    log('2. Customize the HomePage content', 'dim');
    log('3. Add your own routes and pages', 'dim');
    log('4. Modify the color scheme in tailwind.config.js', 'dim');
    log('5. Start building your amazing project!\n', 'dim');

  } catch (error) {
    logError(`\nCleanup failed: ${error.message}`);
    process.exit(1);
  }
}

// Run the cleanup
cleanProject();
