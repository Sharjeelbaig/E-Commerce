# E-commerce Frontend Template

A modern, feature-rich React e-commerce frontend template built with TypeScript, Tailwind CSS, and cutting-edge libraries. Perfect for building scalable online stores with beautiful UI components and smooth animations.

## 🚀 Features

- 🛍️ Complete e-commerce functionality (product catalog, cart, checkout, orders)
- ⚡ Built with React 18 + TypeScript + Vite for lightning-fast development
- 🎨 Beautiful UI with Tailwind CSS and custom design system
- 🎭 Smooth animations with Framer Motion
- 🗄️ State management with Zustand
- 🛣️ Client-side routing with React Router
- 📱 Fully responsive design
- 🔍 Product search and filtering
- ❤️ Wishlist functionality
- 👤 User authentication pages
- 📦 Order history and tracking
- 🛒 Advanced shopping cart with persistence
- 🎯 TypeScript for type safety
- 🧪 Testing setup with Vitest
- 🔧 ESLint + Prettier for code quality
- 🎨 Multiple UI design variants (glass, neomorphism, skeuomorphism)

## 🛠️ Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS with custom design system
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Routing:** React Router v6
- **Forms:** React Hook Form + Zod validation
- **Icons:** React Icons
- **Notifications:** React Hot Toast
- **Testing:** Vitest + Testing Library
- **Code Quality:** ESLint + Prettier + Husky

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/sharjeelbaig/ecommerce.git
   cd ecommerce
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components (Button, Input, etc.)
│   ├── layout/          # Layout components (Header, Footer, etc.)
│   ├── common/          # Common components (ErrorBoundary, etc.)
│   └── others/          # Feature-specific components
├── pages/               # Page components
├── store/               # Zustand state management
├── types/               # TypeScript type definitions
├── constants/           # Mock data and constants
├── utils/               # Utility functions
└── styles/              # Global styles
```

## 🛍️ E-commerce Features

### Product Management
- Product catalog with categories and subcategories
- Product search and filtering
- Product variants (size, color, etc.)
- Product reviews and ratings
- Related products

### Shopping Experience
- Shopping cart with quantity management
- Wishlist functionality
- Product comparison
- Guest and authenticated checkout
- Order tracking

### User Features
- User authentication (login/register)
- User profile management
- Order history
- Address management
- Payment method storage

## 🎨 Customization

### Design System
The template includes a comprehensive design system with:
- Custom color palettes (primary, secondary, accent, neutral)
- Typography scale
- Spacing system
- Animation presets
- Glass morphism effects
- Neomorphism variants
- Skeuomorphism styles

### Tailwind Configuration
Customize the design in `tailwind.config.js`:
- Colors and themes
- Typography
- Animations
- Spacing
- Custom utilities

## 🧪 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests
npm run test:ui      # Run tests with UI
npm run lint         # Lint code
npm run lint:fix     # Fix linting issues
npm run format       # Format code with Prettier
npm run type-check   # TypeScript type checking
```

## 🔧 Development Tools

### Component Generation
```bash
npm run create-component    # Create new component
npm run create-hook        # Create custom hook
npm run create-service     # Create service
```

### Project Management
```bash
npm run clean             # Clean build artifacts
npm run analyze           # Bundle size analysis
```

## 📱 Responsive Design

The template is fully responsive with breakpoints for:
- Mobile (sm): 640px+
- Tablet (md): 768px+
- Desktop (lg): 1024px+
- Large Desktop (xl): 1280px+

## 🚀 Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting service:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern e-commerce platforms
- Built with love for the React community
- Special thanks to all open-source contributors

---

⭐ If you find this template helpful, please give it a star!
