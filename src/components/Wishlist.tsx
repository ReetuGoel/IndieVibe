import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import type { Product } from '../types';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface WishlistProps {
  wishlistItems: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function Wishlist({ wishlistItems, onRemoveFromWishlist, onAddToCart }: WishlistProps) {
  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-8">My Wishlist</h1>
          <div className="text-center py-12">
            <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-600 mb-6">
              Save items you love to your wishlist so you can easily find them later.
            </p>
            <Button onClick={() => window.history.back()}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">My Wishlist</h1>
          <p className="text-gray-600">{wishlistItems.length} items saved</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                  onClick={() => onRemoveFromWishlist(product.id)}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </div>
              
              <CardContent className="p-4">
                <div className="mb-3">
                  <p className="text-sm text-gray-600">{product.brand}</p>
                  <h3 className="font-medium text-gray-900 line-clamp-2">{product.name}</h3>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Button 
                    className="w-full"
                    onClick={() => onAddToCart(product)}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onRemoveFromWishlist(product.id)}
                  >
                    <Heart className="mr-2 h-4 w-4" />
                    Remove from Wishlist
                  </Button>
                </div>

                {/* Product details */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-600">Sizes: </span>
                      <span className="text-gray-900">{product.sizes.slice(0, 3).join(', ')}</span>
                      {product.sizes.length > 3 && (
                        <span className="text-gray-600"> +{product.sizes.length - 3} more</span>
                      )}
                    </div>
                    <div>
                      <span className="text-gray-600">Colors: </span>
                      <span className="text-gray-900">{product.colors.slice(0, 2).join(', ')}</span>
                      {product.colors.length > 2 && (
                        <span className="text-gray-600"> +{product.colors.length - 2} more</span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="mt-12 text-center">
          <Button variant="outline" onClick={() => window.history.back()}>
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}