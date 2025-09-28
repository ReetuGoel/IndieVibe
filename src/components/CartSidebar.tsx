import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import type { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartSidebarProps) {
  const subtotal = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col bg-white shadow-xl">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b">
                      <Dialog.Title className="text-lg font-medium text-gray-900 flex items-center gap-2">
                        <ShoppingBag className="h-5 w-5" />
                        Shopping Cart ({cartItems.length})
                      </Dialog.Title>
                      <button
                        type="button"
                        className="rounded-md text-gray-400 hover:text-gray-500"
                        onClick={onClose}
                      >
                        <X className="h-6 w-6" />
                      </button>
                    </div>

                    <div className="flex flex-col h-full">
                      {cartItems.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center">
                          <div className="text-center">
                            <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                            <p className="text-gray-600">Add some items to get started!</p>
                          </div>
                        </div>
                      ) : (
                        <>
                          {/* Cart Items */}
                          <div className="flex-1 overflow-y-auto py-4 px-4">
                            <div className="space-y-4">
                              {cartItems.map((item, index) => (
                                <div key={index} className="flex gap-4 p-4 border rounded-lg">
                                  <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="w-16 h-16 object-cover rounded-md"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
                                    <p className="text-xs text-gray-600">{item.product.brand}</p>
                                    <p className="text-xs text-gray-600">
                                      {item.size} • {item.color}
                                    </p>
                                    <div className="flex items-center justify-between mt-2">
                                      <div className="flex items-center gap-2">
                                        <button
                                          onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                                          className="h-6 w-6 p-0 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50"
                                        >
                                          <Minus className="h-3 w-3" />
                                        </button>
                                        <span className="text-sm w-8 text-center">{item.quantity}</span>
                                        <button
                                          onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                                          className="h-6 w-6 p-0 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50"
                                        >
                                          <Plus className="h-3 w-3" />
                                        </button>
                                      </div>
                                      <div className="text-right">
                                        <p className="font-medium text-sm">
                                          ${(item.product.price * item.quantity).toFixed(2)}
                                        </p>
                                        <button
                                          onClick={() => onRemoveItem(index)}
                                          className="text-xs text-red-600 hover:text-red-700"
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border-t w-full"></div>

                          {/* Order Summary */}
                          <div className="space-y-4 py-4 px-4">
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                              </div>
                              {subtotal > 0 && subtotal < 50 && (
                                <p className="text-xs text-gray-600">
                                  Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                                </p>
                              )}
                              <div className="border-t pt-2"></div>
                              <div className="flex justify-between font-medium">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                              </div>
                            </div>

                            <button 
                              onClick={onCheckout} 
                              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium hover:bg-blue-700 text-lg"
                            >
                              Proceed to Checkout
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}