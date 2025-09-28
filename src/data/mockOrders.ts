import type { Order } from '../types';
import { mockProducts } from './products';

export const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    userId: 'user-123',
    items: [
      {
        product: mockProducts[0], // Classic White Button-Up Shirt
        size: 'M',
        color: 'White',
        quantity: 1
      },
      {
        product: mockProducts[1], // High-Waisted Denim Jeans
        size: '28',
        color: 'Dark Wash',
        quantity: 1
      }
    ],
    subtotal: 219.98,
    shipping: 0,
    tax: 17.60,
    total: 237.58,
    status: 'delivered',
    paymentMethod: 'Credit Card ending in 4532',
    shippingAddress: {
      id: 'addr-1',
      type: 'home',
      firstName: 'Sarah',
      lastName: 'Johnson',
      street: '123 Main Street',
      apartment: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '555-0123'
    },
    estimatedDelivery: '2024-01-15',
    trackingNumber: 'TRK123456789',
    createdAt: '2024-01-10T10:00:00Z',
    deliveredAt: '2024-01-15T14:30:00Z'
  },
  {
    id: 'ORD-2024-002',
    userId: 'user-123',
    items: [
      {
        product: mockProducts[2], // Floral Summer Dress
        size: 'S',
        color: 'Pink Floral',
        quantity: 2
      }
    ],
    subtotal: 299.98,
    shipping: 0,
    tax: 24.00,
    total: 323.98,
    status: 'shipped',
    paymentMethod: 'PayPal',
    shippingAddress: {
      id: 'addr-2',
      type: 'work',
      firstName: 'Sarah',
      lastName: 'Johnson',
      company: 'Tech Solutions Inc',
      street: '456 Business Ave',
      city: 'New York',
      state: 'NY',
      zipCode: '10002',
      country: 'United States',
      phone: '555-0456'
    },
    estimatedDelivery: '2024-01-25',
    trackingNumber: 'TRK987654321',
    createdAt: '2024-01-20T15:30:00Z'
  },
  {
    id: 'ORD-2024-003',
    userId: 'user-123',
    items: [
      {
        product: mockProducts[8], // Rainbow Striped T-Shirt
        size: '4T',
        color: 'Rainbow',
        quantity: 1
      },
      {
        product: mockProducts[10], // Cozy Hoodie
        size: '4T',
        color: 'Gray',
        quantity: 1
      }
    ],
    subtotal: 64.98,
    shipping: 9.99,
    tax: 5.20,
    total: 80.17,
    status: 'confirmed',
    paymentMethod: 'Apple Pay',
    shippingAddress: {
      id: 'addr-1',
      type: 'home',
      firstName: 'Sarah',
      lastName: 'Johnson',
      street: '123 Main Street',
      apartment: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '555-0123'
    },
    estimatedDelivery: '2024-02-05',
    trackingNumber: 'TRK456789123',
    createdAt: '2024-01-30T09:15:00Z'
  },
  {
    id: 'ORD-2024-004',
    userId: 'user-123',
    items: [
      {
        product: mockProducts[5], // Slim Fit Chinos
        size: '32',
        color: 'Khaki',
        quantity: 1
      }
    ],
    subtotal: 99.99,
    shipping: 0,
    tax: 8.00,
    total: 107.99,
    status: 'pending',
    paymentMethod: 'Credit Card ending in 1234',
    shippingAddress: {
      id: 'addr-1',
      type: 'home',
      firstName: 'Sarah',
      lastName: 'Johnson',
      street: '123 Main Street',
      apartment: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '555-0123'
    },
    estimatedDelivery: '2024-02-10',
    trackingNumber: 'TRK789123456',
    createdAt: '2024-02-03T11:45:00Z'
  }
];