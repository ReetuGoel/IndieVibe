import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartSidebar } from './components/CartSidebar';
import { CheckoutForm } from './components/CheckoutForm';
import { OrderConfirmation } from './components/OrderConfirmation';
import { AdminDashboard } from './components/AdminDashboard';
import { NavigationMenu } from './components/NavigationMenu';
import { OrderHistory } from './components/OrderHistory';
import { OrderTracking } from './components/OrderTracking';
import { UserProfile } from './components/UserProfile';
import { ReturnsAndExchanges } from './components/ReturnsAndExchanges';
import { Wishlist } from './components/Wishlist';
import { HelpAndSupport } from './components/HelpAndSupport';
import { useCart } from './hooks/useCart';
import { mockProducts } from './data/products';
import { mockOrders } from './data/mockOrders';
import type { Product, Order, User, Address } from './types';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

export default function App() {
  // State management
  const [currentView, setCurrentView] = useState('shop'); // shop, checkout, order-confirmation, admin, orders, profile, tracking, returns, wishlist, help
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'men' | 'women' | 'kids'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [products, setProducts] = useState(mockProducts);
  
  // New state for enhanced features
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);

  // Cart functionality
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice
  } = useCart();

  // Filtered products based on category and search
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [products, selectedCategory, searchQuery]);

  // Event handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleAddToCart = (product: Product, size: string, color: string, quantity: number) => {
    addToCart(product, size, color, quantity);
    toast.success('Added to cart!', {
      description: `${product.name} (${size}, ${color}) x${quantity}`
    });
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentView('checkout');
  };

  const handlePlaceOrder = (newOrderData: any) => {
    // Create a proper order object
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      userId: user?.id || 'guest',
      items: cartItems,
      subtotal: getTotalPrice(),
      shipping: getTotalPrice() > 50 ? 0 : 9.99,
      tax: getTotalPrice() * 0.08, // 8% tax
      total: getTotalPrice() + (getTotalPrice() > 50 ? 0 : 9.99) + (getTotalPrice() * 0.08),
      status: 'pending',
      paymentMethod: newOrderData.paymentMethod,
      shippingAddress: newOrderData.shippingAddress,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      trackingNumber: `TRK${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    setOrders(prev => [newOrder, ...prev]);
    setOrderData(newOrderData);
    clearCart();
    setCurrentView('order-confirmation');
    toast.success('Order placed successfully!');
  };

  const handleContinueShopping = () => {
    setCurrentView('shop');
    setOrderData(null);
  };

  const handleBackToShopping = () => {
    setCurrentView('shop');
  };

  // New handler functions for enhanced features
  const handleTrackOrder = (order: Order) => {
    setSelectedOrder(order);
    setCurrentView('tracking');
  };

  const handleReorderItems = (order: Order) => {
    order.items.forEach(item => {
      addToCart(item.product, item.size, item.color, item.quantity);
    });
    toast.success(`${order.items.length} items added to cart from previous order!`);
    setCurrentView('shop');
  };

  const handleInitiateReturn = (order: Order) => {
    setSelectedOrder(order);
    setCurrentView('returns');
  };

  const handleSubmitReturn = (_returnData: any) => {
    // In a real app, this would submit to your backend
    toast.success('Return request submitted successfully! You will receive a confirmation email shortly.');
    setCurrentView('orders');
  };

  const handleUpdateUser = (userData: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...userData } : null);
  };

  const handleAddAddress = (address: Omit<Address, 'id'>) => {
    if (!user) return;
    const newAddress: Address = {
      ...address,
      id: `addr-${Date.now()}`
    };
    setUser(prev => prev ? {
      ...prev,
      addresses: [...prev.addresses, newAddress]
    } : null);
  };

  const handleUpdateAddress = (addressId: string, addressData: Partial<Address>) => {
    if (!user) return;
    setUser(prev => prev ? {
      ...prev,
      addresses: prev.addresses.map(addr => 
        addr.id === addressId ? { ...addr, ...addressData } : addr
      )
    } : null);
  };

  const handleDeleteAddress = (addressId: string) => {
    if (!user) return;
    setUser(prev => prev ? {
      ...prev,
      addresses: prev.addresses.filter(addr => addr.id !== addressId)
    } : null);
  };

  // Wishlist functions
  const handleRemoveFromWishlist = (productId: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleWishlistAddToCart = (product: Product) => {
    // Add to cart with default selections
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    addToCart(product, defaultSize, defaultColor, 1);
  };

  // Admin functions
  const handleAddProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct = {
      ...productData,
      id: `product-${Date.now()}`
    };
    setProducts(prev => [...prev, newProduct]);
    toast.success('Product added successfully!');
  };

  const handleUpdateProduct = (id: string, productData: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...productData } : p));
    toast.success('Product updated successfully!');
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast.success('Product deleted successfully!');
  };

  // Calculate totals for checkout
  const subtotal = getTotalPrice();
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Menu */}
      <NavigationMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Main Content */}
      {currentView === 'shop' && (
        <>
          <Header
            cartItemsCount={getTotalItems()}
            onMenuClick={() => setIsMenuOpen(true)}
            onCartClick={() => setIsCartOpen(true)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          
          <CategoryNav
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          <ProductGrid
            products={filteredProducts}
            onProductClick={handleProductClick}
          />
        </>
      )}

      {currentView === 'checkout' && (
        <CheckoutForm
          cartItems={cartItems}
          subtotal={subtotal}
          shipping={shipping}
          total={total}
          onBack={handleBackToShopping}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {currentView === 'order-confirmation' && orderData && (
        <OrderConfirmation
          orderData={orderData}
          onContinueShopping={handleContinueShopping}
        />
      )}

      {currentView === 'admin' && (
        <AdminDashboard
          products={products}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      )}

      {currentView === 'orders' && (
        <OrderHistory
          orders={orders}
          onTrackOrder={handleTrackOrder}
          onReorderItems={handleReorderItems}
          onInitiateReturn={handleInitiateReturn}
        />
      )}

      {currentView === 'profile' && (
        <UserProfile
          user={user}
          onUpdateUser={handleUpdateUser}
          onAddAddress={handleAddAddress}
          onUpdateAddress={handleUpdateAddress}
          onDeleteAddress={handleDeleteAddress}
        />
      )}

      {currentView === 'tracking' && selectedOrder && (
        <OrderTracking
          order={selectedOrder}
          onBack={() => setCurrentView('orders')}
        />
      )}

      {currentView === 'returns' && selectedOrder && (
        <ReturnsAndExchanges
          order={selectedOrder}
          onBack={() => setCurrentView('orders')}
          onSubmitReturn={handleSubmitReturn}
        />
      )}

      {currentView === 'wishlist' && (
        <Wishlist
          wishlistItems={wishlistItems}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          onAddToCart={handleWishlistAddToCart}
        />
      )}

      {currentView === 'help' && (
        <HelpAndSupport />
      )}

      {/* Modals and Sidebars */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => {
          setIsProductModalOpen(false);
          setSelectedProduct(null);
        }}
        onAddToCart={handleAddToCart}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
