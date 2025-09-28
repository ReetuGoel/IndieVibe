- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Clarify Project Requirements
	React TypeScript e-commerce clothing store application with Vite, Tailwind CSS, shopping cart, user profiles, order tracking, and admin dashboard

- [x] Scaffold the Project
	Created Vite React TypeScript project with all components and functionality

- [x] Customize the Project  
	Implemented complete e-commerce application with shopping cart, product management, user profiles, order tracking, and admin dashboard

- [x] Install Required Extensions
	No specific extensions required

- [x] Compile the Project
	Project builds successfully for production, requires Node.js 20.19+ for development server

- [x] Create and Run Task
	Development server task created, requires Node.js version upgrade to run

- [x] Launch the Project
	Requires Node.js 20.19+ or 22.12+ upgrade to run development server

- [x] Ensure Documentation is Complete
	Comprehensive README.md created with setup instructions, features, and usage guide

---

# StyleHub E-commerce Development Guidelines

## General Development Rules

* **TypeScript First**: Always use proper TypeScript types and interfaces. Import types with `import type { }` syntax when using verbatimModuleSyntax
* **Component Architecture**: Keep components focused and single-purpose. Extract reusable logic into custom hooks
* **File Organization**: Place related components in their own files. Keep file sizes manageable (< 300 lines)
* **Error Handling**: Always handle edge cases like empty states, loading states, and error conditions
* **Performance**: Use `useCallback` and `useMemo` for expensive operations and stable references
* **Accessibility**: Ensure proper ARIA labels, keyboard navigation, and semantic HTML structure

## React & Hooks Guidelines

* **State Management**: Use local state with useState/useReducer. Lift state up only when necessary
* **Custom Hooks**: Extract complex logic into custom hooks (like `useCart`) for reusability
* **Effect Dependencies**: Always include proper dependencies in useEffect, useCallback, and useMemo
* **Conditional Rendering**: Handle loading and empty states gracefully with proper fallbacks
* **Event Handlers**: Use descriptive names like `handleAddToCart`, `handleRemoveItem`

## Design System & Styling

* **CSS Variables**: Use the established CSS custom properties for colors, spacing, and typography
* **Tailwind CSS**: Leverage utility classes for consistent spacing, colors, and responsive design
* **Color Palette**: 
  - Primary: `--primary` for main brand actions (buttons, links)
  - Secondary: `--secondary` for supporting elements
  - Muted: `--muted` for subtle backgrounds and secondary text
  - Destructive: `--destructive` for error states and delete actions
* **Dark Mode**: All components must support both light and dark themes using CSS variables
* **Responsive Design**: Mobile-first approach with responsive breakpoints (sm, md, lg, xl)

## Component Guidelines

### Buttons
* **Primary**: Use `bg-blue-600 hover:bg-blue-700` for main actions (Add to Cart, Checkout)
* **Secondary**: Use `border border-gray-300 hover:bg-gray-50` for alternative actions
* **Destructive**: Use `text-red-600 hover:text-red-500` for delete/remove actions
* **Icons**: Always pair icons with text labels for clarity

### Forms
* **Validation**: Provide real-time validation feedback with clear error messages
* **Labels**: Use semantic labels with proper `htmlFor` attributes
* **Required Fields**: Mark required fields clearly with visual indicators
* **Input States**: Handle focus, error, and disabled states consistently

### Modals & Overlays
* **Accessibility**: Use HeadlessUI Dialog for proper focus management and ARIA attributes
* **Animations**: Use Tailwind transitions for smooth enter/exit animations
* **Backdrop**: Always include backdrop click to close functionality
* **Escape Key**: Support ESC key to close modals

### Data Display
* **Loading States**: Show skeleton loaders or spinners for async operations
* **Empty States**: Provide helpful empty state messages with actionable next steps
* **Error States**: Display user-friendly error messages with retry options
* **Pagination**: Use consistent pagination patterns for large data sets

## E-commerce Specific Guidelines

### Product Display
* **Images**: Always include alt text and proper aspect ratios (square for grid, varied for details)
* **Pricing**: Display prices consistently with currency symbols and proper formatting
* **Inventory**: Show stock status and size/color availability clearly
* **Reviews**: Display ratings with star icons and review counts

### Shopping Cart
* **Item Management**: Use index-based operations for cart items (as implemented in useCart)
* **Quantity Controls**: Provide +/- buttons with direct input capability
* **Price Calculation**: Show subtotals, shipping, tax, and total clearly
* **Persistence**: Consider local storage for cart persistence across sessions

### Checkout Process
* **Form Validation**: Validate all required fields with proper error messages
* **Address Management**: Support multiple addresses with clear selection UI
* **Payment Security**: Use proper form validation for payment information
* **Order Summary**: Always show complete order summary before final submission

### Order Management
* **Status Display**: Use consistent status badges with appropriate colors
* **Tracking**: Provide clear tracking information with timeline display
* **Returns**: Make return process accessible with clear instructions

## Data & API Guidelines

* **Mock Data**: Use realistic mock data that reflects actual e-commerce scenarios
* **Type Safety**: Define proper interfaces for all data structures (Product, Order, User, etc.)
* **Error Handling**: Handle API errors gracefully with user-friendly messages
* **Loading States**: Show appropriate loading indicators for all async operations

## Performance Guidelines

* **Image Optimization**: Use appropriate image sizes and formats for different contexts
* **Code Splitting**: Consider lazy loading for larger components
* **Bundle Size**: Keep dependencies minimal and remove unused imports
* **Caching**: Implement proper caching strategies for product data and user sessions

## Testing Considerations

* **Component Testing**: Ensure components render correctly with various prop combinations
* **User Interactions**: Test cart operations, form submissions, and navigation flows
* **Edge Cases**: Test empty states, error conditions, and boundary values
* **Accessibility**: Test keyboard navigation and screen reader compatibility

## Security Guidelines

* **Input Validation**: Sanitize all user inputs, especially in forms
* **Data Exposure**: Never expose sensitive data in client-side code
* **Authentication**: Implement proper authentication flows for user accounts
* **Payment Processing**: Follow PCI compliance guidelines for payment handling