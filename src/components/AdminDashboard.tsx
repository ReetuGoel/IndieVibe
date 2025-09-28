import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import type { Product } from '../types';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Separator } from './ui/separator';

interface AdminDashboardProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (id: string, product: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
}

export function AdminDashboard({ 
  products, 
  onAddProduct, 
  onUpdateProduct, 
  onDeleteProduct 
}: AdminDashboardProps) {
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    originalPrice: '',
    image: '',
    images: [''],
    description: '',
    category: 'women' as 'men' | 'women' | 'kids',
    sizes: [] as string[],
    colors: [] as string[],
    rating: '4.5',
    reviewCount: '0',
    isNew: false,
    isSale: false
  });

  const allSizes = {
    women: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    men: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    kids: ['2T', '3T', '4T', '5T', '6', '7', '8', '10', '12', '14']
  };

  const allColors = [
    'Black', 'White', 'Gray', 'Navy', 'Blue', 'Light Blue',
    'Red', 'Pink', 'Purple', 'Green', 'Yellow', 'Orange',
    'Brown', 'Beige', 'Cream', 'Khaki'
  ];

  const resetForm = () => {
    setFormData({
      name: '',
      brand: '',
      price: '',
      originalPrice: '',
      image: '',
      images: [''],
      description: '',
      category: 'women',
      sizes: [],
      colors: [],
      rating: '4.5',
      reviewCount: '0',
      isNew: false,
      isSale: false
    });
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      brand: product.brand,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      image: product.image,
      images: product.images,
      description: product.description,
      category: product.category,
      sizes: product.sizes,
      colors: product.colors,
      rating: product.rating.toString(),
      reviewCount: product.reviewCount.toString(),
      isNew: product.isNew || false,
      isSale: product.isSale || false
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const productData = {
      name: formData.name,
      brand: formData.brand,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      image: formData.image,
      images: formData.images.filter(img => img.trim() !== ''),
      description: formData.description,
      category: formData.category,
      sizes: formData.sizes,
      colors: formData.colors,
      rating: parseFloat(formData.rating),
      reviewCount: parseInt(formData.reviewCount),
      isNew: formData.isNew,
      isSale: formData.isSale
    };

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, productData);
      setEditingProduct(null);
    } else {
      onAddProduct(productData);
      setIsAddingProduct(false);
    }
    
    resetForm();
  };

  const handleCancel = () => {
    setIsAddingProduct(false);
    setEditingProduct(null);
    resetForm();
  };

  const handleSizeToggle = (size: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      sizes: checked 
        ? [...prev.sizes, size]
        : prev.sizes.filter(s => s !== size)
    }));
  };

  const handleColorToggle = (color: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      colors: checked 
        ? [...prev.colors, color]
        : prev.colors.filter(c => c !== color)
    }));
  };

  const handleImageChange = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.map((img, i) => i === index ? value : img)
    }));
  };

  const addImageField = () => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, '']
    }));
  };

  const removeImageField = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const isDialogOpen = isAddingProduct || editingProduct !== null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <Button onClick={() => setIsAddingProduct(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold">{products.length}</div>
              <p className="text-sm text-gray-600">Total Products</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold">
                {products.filter(p => p.category === 'women').length}
              </div>
              <p className="text-sm text-gray-600">Women's Items</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold">
                {products.filter(p => p.category === 'men').length}
              </div>
              <p className="text-sm text-gray-600">Men's Items</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold">
                {products.filter(p => p.category === 'kids').length}
              </div>
              <p className="text-sm text-gray-600">Kids' Items</p>
            </CardContent>
          </Card>
        </div>

        {/* Products Table */}
        <Card>
          <CardHeader>
            <CardTitle>Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Image</th>
                    <th className="text-left p-2">Name</th>
                    <th className="text-left p-2">Brand</th>
                    <th className="text-left p-2">Category</th>
                    <th className="text-left p-2">Price</th>
                    <th className="text-left p-2">Status</th>
                    <th className="text-left p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      </td>
                      <td className="p-2 font-medium">{product.name}</td>
                      <td className="p-2 text-gray-600">{product.brand}</td>
                      <td className="p-2 capitalize">{product.category}</td>
                      <td className="p-2">
                        <div>
                          <span className="font-medium">${product.price.toFixed(2)}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through ml-2">
                              ${product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="flex gap-1">
                          {product.isNew && (
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                              New
                            </span>
                          )}
                          {product.isSale && (
                            <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                              Sale
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(product)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onDeleteProduct(product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Add/Edit Product Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={() => handleCancel()}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="brand">Brand *</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="price">Price *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="originalPrice">Original Price (Optional)</Label>
                  <Input
                    id="originalPrice"
                    type="number"
                    step="0.01"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value: any) => setFormData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="women">Women</SelectItem>
                      <SelectItem value="men">Men</SelectItem>
                      <SelectItem value="kids">Kids</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="rating">Rating</Label>
                  <Input
                    id="rating"
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData(prev => ({ ...prev, rating: e.target.value }))}
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  required
                />
              </div>

              {/* Images */}
              <div>
                <Label>Images</Label>
                <div className="space-y-2">
                  {formData.images.map((image, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder={index === 0 ? "Main image URL *" : "Additional image URL"}
                        value={image}
                        onChange={(e) => handleImageChange(index, e.target.value)}
                        required={index === 0}
                      />
                      {index > 0 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeImageField(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addImageField}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Image
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Sizes */}
              <div>
                <Label>Available Sizes *</Label>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-2">
                  {allSizes[formData.category].map((size) => (
                    <Label key={size} className="flex items-center space-x-2 cursor-pointer">
                      <Checkbox
                        checked={formData.sizes.includes(size)}
                        onCheckedChange={(checked: boolean) => handleSizeToggle(size, checked)}
                      />
                      <span className="text-sm">{size}</span>
                    </Label>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <Label>Available Colors *</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                  {allColors.map((color) => (
                    <Label key={color} className="flex items-center space-x-2 cursor-pointer">
                      <Checkbox
                        checked={formData.colors.includes(color)}
                        onCheckedChange={(checked: boolean) => handleColorToggle(color, checked)}
                      />
                      <span className="text-sm">{color}</span>
                    </Label>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Flags */}
              <div className="grid grid-cols-2 gap-4">
                <Label className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={formData.isNew}
                    onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, isNew: checked }))}
                  />
                  <span>Mark as New</span>
                </Label>
                <Label className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={formData.isSale}
                    onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, isSale: checked }))}
                  />
                  <span>Mark as Sale</span>
                </Label>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button type="submit">
                  <Save className="mr-2 h-4 w-4" />
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}