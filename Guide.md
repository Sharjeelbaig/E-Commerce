# React Template Project

A modern React template with customizable components, utility scripts, and best practices built-in. This template accelerates development with pre-configured components, hooks, and automation scripts. You don't need to create components from scratch, as this template provides a solid foundation with reusable components and utilities. You don't need to worry about creating page and setting up layouts, as the template includes scripts to generate pages with predefined layouts. The template is designed to be flexible and adaptable to various project requirements, allowing you to focus on building your application rather than setting up the infrastructure.
You will get three four varieties of components: Modern, Glassmorphic, and Neumorphic and Skeuomorphic. You can choose the one that fits your project best. You can modify color pallate from tailwind.config.js file or use the utility script to change the color theme. You will get stuck when there is need of something like RTE, Form, or Table or anything that is not available in the template, you can use the utility scripts to create new components, modify the newly created component, use libraries like react-table, react-hook-form, or any other library to create the component you need.

## Project Structure Overview

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base components (Button, Input, Card, etc.)
│   ├── layout/         # Layout components (Header, Footer, Layout)
│   ├── common/         # Shared components (ErrorBoundary, LoadingSpinner)
│   └── demo/           # Component showcases (can be removed with clean-project script)
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript definitions
├── constants/          # Application constants
├── services/           # API services
├── store/              # State management
└── styles/             # Global styles and Tailwind configuration
```

## Utility Scripts

All utility scripts are located in the `project-setup/scripts/` directory:

### Project Setup

- **Clean Project Script**
  ```bash
  node scripts/clean-project.js
  ```
  or 

  ```bash
  npm run clean-project
  ```

  Removes demo content and sets up a minimal project structure with only essential components.

- **Color Palette Modification**
  ```bash
  node scripts/modify-color-palette.js
  ```
  or

  ```bash
  npm run modify-color-palette
  ```
  Changes the project's color theme by updating Tailwind config with predefined palettes.

- **Route Creation**
  ```bash
  node scripts/create-route.js <RouteName>
  ```
  or

  ```bash
  npm run create-route <RouteName>
  ```
  Interactive: Generates new pages with predefined layouts from available options.

  ```bash
  npm run create-route <RouteName> <layout-name>
  ```
  or
  
  ```bash
  npm run create-route <RouteName> <layout-number>
  ```
  Direct: Creates a route with the specified layout immediately.

  **Available Layouts:**
  | name            | number |
  |-----------------|--------|
  | split-screen    | 1      |
  | sidebar-content | 2      |
  | header-content  | 3      |
  | dashboard       | 4      |
  | holy-grail      | 5      |
  | card-grid       | 6      |
  | masonry         | 7      |
  | form            | 8      |
  | mobile-first    | 9      |

### Component Generation

- **Component Creation**
  ```bash
  node scripts/create-component.js
  ```
  or
  
  ```bash
  npm run create-component
  ```
  Creates new components with proper structure and optional test files.

- **Hook Creation**
  ```bash
  node scripts/create-hook.js
  ```
  or
  
  ```bash
  npm run create-hook
  ```
  Creates custom React hooks with boilerplate code.

- **Service Creation**
  ```bash
  node scripts/create-service.js
  ```
  or
  
  ```bash
  npm run create-service
  ```
  Creates API service modules with proper structure.

- **Icon Generation**
  ```bash
  node scripts/generate-icons.js
  ```
  or
  
  ```bash
  npm run generate-icons
  ```
  Generates icon components from SVG files.

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Check code style
- `npm run format` - Format code with Prettier

## Customization

Use the utility scripts mentioned above to customize the project structure, components, and theme to suit your needs. The template is designed to be flexible and adaptable to various project requirements.


## Prompt Guidence
- Tell the model not to modify any defined components
- Tell the AI to use the utility scripts to create new components
- Tell the AI what screens to create and their layouts (for example, settings app with user profile as mobile first layout, auth as split screen layout, etc.)
- Tell the AI about color scheme and theme you want to use (for example, light theme with primary color as blue, secondary color as green, etc.) or ( use kurzgesagt color palette)
- Tell the AI not to use color palette script instead modify tailwind.config.js file directly
- Tell the AI not to use any third party libraries unless necessary
- Tell the model not to touch the infrastructure of the project

### Example:
```
Looking at your project, I can see you're working with a React template that provides pre-built components, layouts, and utility scripts to speed up development. Let me create an E-commerce project prompt based on this template.

# E-Commerce Project Prompt

## Project Overview
Create a modern, responsive e-commerce application using the React template provided. The application should include product browsing, user authentication, shopping cart functionality, and checkout process.

## Requirements

### Layout and Screens
1. **Homepage** - Use the `card-grid` layout (#6) to display featured products
2. **Product Listing** - Use the `masonry` layout (#7) for catalog browsing
3. **Product Detail** - Use the `sidebar-content` layout (#2) with product images on one side and details on the other
4. **Shopping Cart** - Use the `dashboard` layout (#4) to display cart items and summary
5. **Checkout** - Use the `form` layout (#8) for payment and shipping information
6. **User Profile** - Use the `mobile-first` layout (#9) for responsive account management
7. **Authentication** - Use the `split-screen` layout (#1) for login/signup pages

### Design Guidelines
- Use a clean, modern design style for all components
- Primary color: Blue (#3b82f6)
- Secondary color: Slate (#64748b)
- Accent color: Amber (#f59e0b)
- Background: Light gray (#f9fafb)
- Do not use the color palette script; modify tailwind.config.js directly

### Functionality
- Product browsing and filtering
- User authentication (login/signup)
- Shopping cart management
- Checkout process
- User profile management
- Order history

### Technical Guidelines
- Do not modify any existing UI components in the template
- Use utility scripts (create-component, create-route, etc.) to generate new components and routes
- Do not use any third-party libraries unless absolutely necessary
- Do not modify the project infrastructure
- Use the Zustand store for state management (already included)
- Implement responsive design for mobile, tablet, and desktop

### Data Structure
- Products should include: id, name, description, price, images, category, stock status
- Users should include: id, name, email, address
- Orders should include: id, user_id, products, total, status, date

## Implementation Order
1. Set up routes and basic page layouts
2. Implement product browsing functionality
3. Add authentication pages
4. Implement shopping cart functionality
5. Add checkout process
6. Create user profile management
7. Add order history

Remember to leverage the template's existing components and utilities to maximize development efficiency. The project should be fully responsive and follow modern web accessibility standards. Keep the app real world except mockup data practice
```

