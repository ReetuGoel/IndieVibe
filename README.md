# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

# StyleHub - E-commerce Clothing Store

A modern React TypeScript e-commerce application built with Vite, Tailwind CSS, and comprehensive features for online clothing retail.

## 🚨 Important Note

This project requires **Node.js version 20.19+ or 22.12+**. The current system has Node.js v18.20.4, which is not compatible with Vite v7. Please upgrade Node.js to run the development server.

## Features

### 🛍️ Shopping Experience
- **Product Catalog**: Browse products by category (Men, Women, Kids)
- **Search & Filter**: Find products quickly with search functionality
- **Product Details**: Detailed product views with image gallery
- **Shopping Cart**: Add, remove, and manage cart items
- **Wishlist**: Save favorite products for later

### 🛒 E-commerce Functionality
- **Checkout Process**: Complete order placement with payment forms
- **Order Management**: Track orders and view order history
- **User Profiles**: Manage personal information and addresses
- **Returns & Exchanges**: Initiate return requests for delivered orders

### 👑 Admin Features
- **Admin Dashboard**: Product management and analytics
- **Inventory Management**: Add, edit, and delete products
- **Order Tracking**: Monitor all customer orders

### 🎨 User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Clean design with Tailwind CSS
- **Toast Notifications**: User feedback for actions
- **Modal Dialogs**: Smooth product detail and cart experiences

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Headless UI, Lucide React icons
- **Notifications**: Sonner toast library
- **State Management**: React hooks (useState, useMemo)

## Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # UI components (toasts, etc.)
│   ├── Header.tsx       # Main navigation header
│   ├── ProductGrid.tsx  # Product display grid
│   ├── CartSidebar.tsx  # Shopping cart sidebar
│   ├── CheckoutForm.tsx # Order checkout form
│   └── ...             # Other feature components
├── hooks/               # Custom React hooks
│   └── useCart.ts      # Shopping cart logic
├── data/               # Mock data
│   ├── products.ts     # Sample product data
│   └── mockOrders.ts   # Sample order data
├── types.ts            # TypeScript type definitions
└── App.tsx            # Main application component
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## Usage Guide

### For Customers

1. **Browse Products**: Use the category navigation or search to find items
2. **View Details**: Click any product to see detailed information
3. **Add to Cart**: Select size, color, and quantity, then add to cart
4. **Checkout**: Review cart and complete the checkout process
5. **Track Orders**: View order history and track shipments
6. **Manage Profile**: Update personal information and addresses

### For Admins

1. **Access Admin**: Navigate to the Admin Dashboard from the menu
2. **Manage Products**: Add, edit, or remove products from the catalog
3. **View Analytics**: Monitor sales and product performance
4. **Handle Orders**: Track and manage customer orders

## Customization

### Adding New Products

Edit `src/data/products.ts` to add new products:

```typescript
{
  id: 'unique-id',
  name: 'Product Name',
  brand: 'Brand Name',
  price: 99.99,
  image: 'image-url',
  category: 'men' | 'women' | 'kids',
  sizes: ['S', 'M', 'L'],
  colors: ['Color1', 'Color2'],
  description: 'Product description',
  rating: 4.5,
  reviewCount: 100
}
```

### Styling

The project uses Tailwind CSS for styling. Modify styles by:
- Editing existing component classes
- Adding new utility classes
- Customizing the Tailwind config in `tailwind.config.js`

### State Management

The app uses React hooks for state management:
- `useCart` hook for shopping cart functionality
- Component-level state for UI interactions
- Props drilling for data flow between components

## Known Issues

1. **Node.js Compatibility**: Requires Node.js 20.19+ for Vite v7
2. **Tailwind CSS**: Some utility classes may show warnings but don't affect functionality
3. **Mock Data**: Currently uses static mock data instead of a real backend

## Future Enhancements

- [ ] User authentication and login system
- [ ] Real backend API integration
- [ ] Payment gateway integration
- [ ] Product reviews and ratings
- [ ] Advanced filtering and sorting
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Product recommendations
- [ ] Inventory management
- [ ] Analytics dashboard

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues or questions:
- Create an issue in the repository
- Check the FAQ in the Help & Support section
- Contact the development team

---

**Note**: This is a demo application. For production use, implement proper security measures, backend integration, and testing.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
