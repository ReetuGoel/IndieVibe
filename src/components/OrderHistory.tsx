import type { Order } from '../types';

interface OrderHistoryProps {
  orders: Order[];
  onTrackOrder: (order: Order) => void;
  onReorderItems: (order: Order) => void;
  onInitiateReturn: (order: Order) => void;
}

export function OrderHistory({ orders, onTrackOrder, onReorderItems, onInitiateReturn }: OrderHistoryProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Order History</h1>
          
          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No orders found.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">Order #{order.id}</h3>
                      <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-sm ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'confirmed' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'pending' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {order.items.length} item(s) • ${order.total.toFixed(2)}
                  </p>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => onTrackOrder(order)}
                      className="text-blue-600 hover:text-blue-500 text-sm"
                    >
                      Track Order
                    </button>
                    <button 
                      onClick={() => onReorderItems(order)}
                      className="text-green-600 hover:text-green-500 text-sm"
                    >
                      Reorder
                    </button>
                    {order.status === 'delivered' && (
                      <button 
                        onClick={() => onInitiateReturn(order)}
                        className="text-orange-600 hover:text-orange-500 text-sm"
                      >
                        Return
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}