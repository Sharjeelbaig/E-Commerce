# Contributing to React Boilerplate Pro

Thank you for your interest in contributing to React Boilerplate Pro! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm 9 or higher
- Git

### Development Setup

1. **Fork and clone the repository**
   \`\`\`bash
   git clone https://github.com/your-username/react-boilerplate-pro.git
   cd react-boilerplate-pro
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment**
   \`\`\`bash
   cp .env.example .env
   \`\`\`

4. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

## 📋 Development Guidelines

### Code Style

We use ESLint and Prettier to maintain consistent code style:

\`\`\`bash
# Check linting
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
\`\`\`

### TypeScript

- All new code must be written in TypeScript
- Use strict type checking
- Avoid \`any\` types - use proper typing
- Export types from \`@types/index.ts\` when shared

### Component Guidelines

1. **Use functional components with hooks**
2. **Follow the component structure:**
   \`\`\`typescript
   interface ComponentProps {
     // Props interface
   }

   export function Component({ prop1, prop2 }: ComponentProps) {
     // Component logic
     return (
       // JSX
     )
   }
   \`\`\`

3. **Use forwardRef for UI components:**
   \`\`\`typescript
   export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
     ({ children, ...props }, ref) => {
       return <button ref={ref} {...props}>{children}</button>
     }
   )
   \`\`\`

### Styling Guidelines

1. **Use Tailwind CSS classes**
2. **Follow the design system:**
   - Colors: Use the defined color palette
   - Spacing: Use the 8px spacing system
   - Typography: Use consistent font sizes and weights

3. **Component-specific styles:**
   \`\`\`typescript
   const variants = {
     primary: 'bg-primary-600 text-white',
     secondary: 'bg-gray-200 text-gray-900',
   }
   \`\`\`

### Testing

1. **Write tests for all new components and functions**
2. **Use React Testing Library for component tests**
3. **Follow the testing structure:**
   \`\`\`typescript
   describe('ComponentName', () => {
     it('should render correctly', () => {
       // Test implementation
     })

     it('should handle user interactions', () => {
       // Test implementation
     })
   })
   \`\`\`

4. **Run tests before submitting:**
   \`\`\`bash
   npm run test
   npm run test:coverage
   \`\`\`

## 🔄 Contribution Process

### 1. Issue First
- Check existing issues before creating new ones
- For new features, create an issue to discuss the approach
- For bugs, provide reproduction steps and environment details

### 2. Branch Naming
Use descriptive branch names:
- \`feature/add-dark-mode\`
- \`fix/button-accessibility\`
- \`docs/update-readme\`
- \`refactor/simplify-api-client\`

### 3. Commit Messages
Follow conventional commit format:
\`\`\`
type(scope): description

[optional body]

[optional footer]
\`\`\`

Types:
- \`feat\`: New feature
- \`fix\`: Bug fix
- \`docs\`: Documentation changes
- \`style\`: Code style changes (formatting, etc.)
- \`refactor\`: Code refactoring
- \`test\`: Adding or updating tests
- \`chore\`: Maintenance tasks

Examples:
\`\`\`
feat(ui): add dark mode toggle component
fix(api): handle network errors in user service
docs(readme): update installation instructions
\`\`\`

### 4. Pull Request Process

1. **Create a pull request with:**
   - Clear title and description
   - Link to related issues
   - Screenshots for UI changes
   - Test coverage information

2. **PR Template:**
   \`\`\`markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing
   - [ ] Tests pass locally
   - [ ] Added tests for new functionality
   - [ ] Manual testing completed

   ## Screenshots (if applicable)
   
   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Documentation updated
   \`\`\`

3. **Review Process:**
   - All PRs require at least one review
   - Address feedback promptly
   - Keep PRs focused and reasonably sized

## 🎯 Areas for Contribution

### High Priority
- **Accessibility improvements**
- **Performance optimizations**
- **Test coverage improvements**
- **Documentation enhancements**

### Feature Requests
- **Dark mode implementation**
- **Internationalization (i18n)**
- **Additional UI components**
- **More automation scripts**

### Bug Fixes
- Check the [issues](https://github.com/your-repo/issues) for reported bugs
- Test edge cases and error scenarios

## 📚 Resources

### Documentation
- [React Documentation](https://reactjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide)

### Tools
- [React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools)
- [Redux DevTools](https://chrome.google.com/webstore/detail/redux-devtools)

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Environment information:**
   - OS and version
   - Node.js version
   - Browser and version
   - Package versions

2. **Reproduction steps:**
   - Clear step-by-step instructions
   - Expected vs actual behavior
   - Screenshots or videos if applicable

3. **Additional context:**
   - Error messages
   - Console logs
   - Network requests (if relevant)

## 💡 Suggesting Features

For feature requests:

1. **Check existing issues** to avoid duplicates
2. **Provide context** about the problem you're solving
3. **Describe the solution** you'd like to see
4. **Consider alternatives** you've thought about
5. **Add mockups or examples** if applicable

## 🏆 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Special thanks in documentation

## 📞 Getting Help

If you need help:

1. **Check the documentation** first
2. **Search existing issues** for similar problems
3. **Join our discussions** for general questions
4. **Create an issue** for specific problems

## 📄 License

By contributing, you agree that your contributions will be licensed under the same MIT License that covers the project.

---

Thank you for contributing to React Boilerplate Pro! 🚀