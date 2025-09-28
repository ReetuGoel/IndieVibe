import React, { useState } from 'react';
import { ArrowLeft, Package, RefreshCw } from 'lucide-react';
import type { Order } from '../types';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';

interface ReturnsAndExchangesProps {
  order: Order;
  onBack: () => void;
  onSubmitReturn: (returnData: any) => void;
}

export function ReturnsAndExchanges({ order, onBack, onSubmitReturn }: ReturnsAndExchangesProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [returnReason, setReturnReason] = useState('');
  const [returnType, setReturnType] = useState<'return' | 'exchange'>('return');
  const [description, setDescription] = useState('');

  const returnReasons = [
    'Item doesn\'t fit',
    'Wrong item received',
    'Item damaged/defective',
    'Item not as described',
    'Changed my mind',
    'Quality issues',
    'Other'
  ];

  const handleItemSelection = (itemIndex: number, checked: boolean) => {
    const itemId = `${itemIndex}`;
    setSelectedItems(prev => 
      checked 
        ? [...prev, itemId]
        : prev.filter(id => id !== itemId)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedItems.length === 0) {
      alert('Please select at least one item to return/exchange');
      return;
    }
    
    if (!returnReason) {
      alert('Please select a reason for the return/exchange');
      return;
    }

    const returnData = {
      orderId: order.id,
      type: returnType,
      selectedItems: selectedItems.map(itemId => ({
        itemIndex: parseInt(itemId),
        item: order.items[parseInt(itemId)]
      })),
      reason: returnReason,
      description,
      submittedAt: new Date().toISOString()
    };

    onSubmitReturn(returnData);
  };

  const selectedItemsCount = selectedItems.length;
  const totalRefundAmount = selectedItems.reduce((total, itemId) => {
    const item = order.items[parseInt(itemId)];
    return total + (item.product.price * item.quantity);
  }, 0);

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
          {/* Order Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="mr-2 h-5 w-5" />
                Return/Exchange Request - Order #{order.id}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Order Date</p>
                  <p className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-gray-600">Total Paid</p>
                  <p className="font-medium">${order.total.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-600">Status</p>
                  <p className="font-medium capitalize">{order.status}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Return Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Return or Exchange?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Label className="flex items-center space-x-3 cursor-pointer p-4 border rounded-lg hover:bg-gray-50">
                    <input
                      type="radio"
                      name="returnType"
                      value="return"
                      checked={returnType === 'return'}
                      onChange={(e) => setReturnType(e.target.value as 'return')}
                      className="h-4 w-4"
                    />
                    <div>
                      <div className="font-medium">Return for Refund</div>
                      <div className="text-sm text-gray-600">Get your money back</div>
                    </div>
                  </Label>
                  <Label className="flex items-center space-x-3 cursor-pointer p-4 border rounded-lg hover:bg-gray-50">
                    <input
                      type="radio"
                      name="returnType"
                      value="exchange"
                      checked={returnType === 'exchange'}
                      onChange={(e) => setReturnType(e.target.value as 'exchange')}
                      className="h-4 w-4"
                    />
                    <div>
                      <div className="font-medium">Exchange Item</div>
                      <div className="text-sm text-gray-600">Different size/color</div>
                    </div>
                  </Label>
                </div>
              </CardContent>
            </Card>

            {/* Item Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Items to {returnType === 'return' ? 'Return' : 'Exchange'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
                      <Checkbox
                        id={`item-${index}`}
                        checked={selectedItems.includes(index.toString())}
                        onCheckedChange={(checked) => handleItemSelection(index, checked as boolean)}
                      />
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

            {/* Return Reason */}
            <Card>
              <CardHeader>
                <CardTitle>Reason for {returnType === 'return' ? 'Return' : 'Exchange'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="returnReason">Please select a reason *</Label>
                    <Select value={returnReason} onValueChange={setReturnReason}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a reason" />
                      </SelectTrigger>
                      <SelectContent>
                        {returnReasons.map((reason) => (
                          <SelectItem key={reason} value={reason}>
                            {reason}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="description">Additional Details (Optional)</Label>
                    <Textarea
                      id="description"
                      placeholder="Please provide more details about your return/exchange request..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Summary */}
            {selectedItemsCount > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <RefreshCw className="mr-2 h-5 w-5" />
                    {returnType === 'return' ? 'Return' : 'Exchange'} Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Items selected:</span>
                      <span>{selectedItemsCount}</span>
                    </div>
                    {returnType === 'return' && (
                      <div className="flex justify-between text-sm">
                        <span>Estimated refund:</span>
                        <span className="font-medium">${totalRefundAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="text-sm text-gray-600">
                      <h4 className="font-medium mb-2">What happens next?</h4>
                      <ul className="space-y-1 list-disc list-inside">
                        <li>We'll review your request within 1-2 business days</li>
                        <li>You'll receive a prepaid return shipping label via email</li>
                        {returnType === 'return' ? (
                          <>
                            <li>Once we receive your items, we'll process your refund</li>
                            <li>Refunds typically take 3-5 business days to appear</li>
                          </>
                        ) : (
                          <>
                            <li>We'll send your replacement items once we receive the return</li>
                            <li>Exchange processing takes 5-7 business days</li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button 
                type="submit" 
                size="lg"
                disabled={selectedItemsCount === 0 || !returnReason}
              >
                Submit {returnType === 'return' ? 'Return' : 'Exchange'} Request
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}