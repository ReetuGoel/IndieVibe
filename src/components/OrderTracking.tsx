import { ArrowLeft, Package, Truck, MapPin, CheckCircle } from 'lucide-react';
import type { Order } from '../types';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
}

export function OrderTracking({ order, onBack }: OrderTrackingProps) {
  const trackingSteps = [
    {
      id: 'pending',
      title: 'Order Placed',
      description: 'We have received your order',
      icon: Package,
      completed: true,
      current: order.status === 'pending'
    },
    {
      id: 'confirmed',
      title: 'Order Confirmed',
      description: 'Your order has been confirmed and is being processed',
      icon: CheckCircle,
      completed: ['confirmed', 'shipped', 'delivered'].includes(order.status),
      current: order.status === 'confirmed'
    },
    {
      id: 'shipped',
      title: 'Shipped',
      description: 'Your order is on its way',
      icon: Truck,
      completed: ['shipped', 'delivered'].includes(order.status),
      current: order.status === 'shipped'
    },
    {
      id: 'delivered',
      title: 'Delivered',
      description: 'Your order has been delivered',
      icon: MapPin,
      completed: order.status === 'delivered',
      current: order.status === 'delivered'
    }
  ];

  const mockTrackingUpdates = [
    {
      status: 'Order Placed',
      location: 'StyleShop Warehouse',
      timestamp: order.createdAt,
      description: 'Your order has been received and is being processed.'
    },
    ...(order.status !== 'pending' ? [{
      status: 'Order Confirmed',
      location: 'StyleShop Warehouse',
      timestamp: new Date(new Date(order.createdAt).getTime() + 2 * 60 * 60 * 1000).toISOString(),
      description: 'Your order has been confirmed and items are being prepared for shipment.'
    }] : []),
    ...(order.status === 'shipped' || order.status === 'delivered' ? [{
      status: 'Package Shipped',
      location: 'Shipping Facility',
      timestamp: new Date(new Date(order.createdAt).getTime() + 24 * 60 * 60 * 1000).toISOString(),
      description: 'Your package has been shipped and is on its way to you.'
    }] : []),
    ...(order.status === 'delivered' ? [{
      status: 'Out for Delivery',
      location: 'Local Delivery Center',
      timestamp: order.deliveredAt ? new Date(new Date(order.deliveredAt).getTime() - 2 * 60 * 60 * 1000).toISOString() : '',
      description: 'Your package is out for delivery and will arrive today.'
    }, {
      status: 'Delivered',
      location: 'Delivery Address',
      timestamp: order.deliveredAt || '',
      description: 'Your package has been successfully delivered.'
    }] : [])
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Orders
        </Button>

        <div className="space-y-6">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Order #{order.id}</CardTitle>
                  <p className="text-sm text-gray-600">
                    Tracking Number: {order.trackingNumber}
                  </p>
                </div>
                <Badge className={getStatusColor(order.status)}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium mb-1">Order Date</h4>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Estimated Delivery</h4>
                  <p className="text-sm text-gray-600">{order.estimatedDelivery}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Total</h4>
                  <p className="text-sm text-gray-600">${order.total.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tracking Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Tracking Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {trackingSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.id} className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                        step.completed 
                          ? 'bg-green-100 text-green-600' 
                          : step.current 
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-gray-100 text-gray-400'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`font-medium ${
                            step.completed || step.current ? 'text-gray-900' : 'text-gray-500'
                          }`}>
                            {step.title}
                          </h4>
                          {step.current && (
                            <Badge variant="secondary" className="text-xs">Current</Badge>
                          )}
                        </div>
                        <p className={`text-sm ${
                          step.completed || step.current ? 'text-gray-600' : 'text-gray-400'
                        }`}>
                          {step.description}
                        </p>
                      </div>
                      {index < trackingSteps.length - 1 && (
                        <div className={`absolute left-5 top-10 w-0.5 h-6 ${
                          step.completed ? 'bg-green-200' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Tracking Updates */}
          <Card>
            <CardHeader>
              <CardTitle>Tracking Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTrackingUpdates.reverse().map((update, index) => (
                  <div key={index} className="flex gap-4 pb-4 border-b border-gray-100 last:border-b-0">
                    <div className="flex-shrink-0 w-3 h-3 bg-blue-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{update.status}</h4>
                        <span className="text-xs text-gray-500">
                          {new Date(update.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{update.description}</p>
                      <p className="text-xs text-gray-500">{update.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{item.product.name}</h4>
                      <p className="text-sm text-gray-600">{item.product.brand}</p>
                      <p className="text-sm text-gray-600">
                        Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                      </p>
                      <p className="font-medium">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-gray-600">
                <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                <p>{order.shippingAddress.street}</p>
                {order.shippingAddress.apartment && (
                  <p>{order.shippingAddress.apartment}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}