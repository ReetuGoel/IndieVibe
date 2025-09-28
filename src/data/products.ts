import type { Product } from '../types';

export const mockProducts: Product[] = [
  // Women's Section
  {
    id: '1',
    name: 'Classic White Button-Up Shirt',
    brand: 'StyleCo',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1596003906949-67221c37965c?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=500&h=600&fit=crop'
    ],
    description: 'A timeless white button-up shirt perfect for professional and casual wear. Made from premium cotton with a comfortable fit.',
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Light Blue', 'Pink'],
    rating: 4.5,
    reviewCount: 128,
    isSale: true
  },
  {
    id: '2',
    name: 'High-Waisted Denim Jeans',
    brand: 'DenimPro',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=500&h=600&fit=crop'
    ],
    description: 'Premium high-waisted jeans with a flattering fit and comfortable stretch. Perfect for everyday wear.',
    category: 'women',
    sizes: ['24', '26', '28', '30', '32', '34'],
    colors: ['Dark Wash', 'Light Wash', 'Black'],
    rating: 4.8,
    reviewCount: 95,
    isNew: true
  },
  {
    id: '3',
    name: 'Floral Summer Dress',
    brand: 'FloralFab',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552824128-c0b6b8b70de1?w=500&h=600&fit=crop'
    ],
    description: 'Beautiful floral print dress perfect for summer occasions. Lightweight and breathable fabric.',
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink Floral', 'Blue Floral', 'Yellow Floral'],
    rating: 4.6,
    reviewCount: 73
  },
  {
    id: '4',
    name: 'Cozy Knit Sweater',
    brand: 'WarmWear',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500&h=600&fit=crop'
    ],
    description: 'Soft and cozy knit sweater perfect for cooler weather. Made from premium wool blend.',
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Gray', 'Navy', 'Burgundy'],
    rating: 4.7,
    reviewCount: 156,
    isSale: true
  },

  // Men's Section
  {
    id: '5',
    name: 'Classic Fit Polo Shirt',
    brand: 'PoloMax',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=500&h=600&fit=crop'
    ],
    description: 'Premium cotton polo shirt with classic fit. Perfect for both casual and business casual occasions.',
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Navy', 'Black', 'Green'],
    rating: 4.4,
    reviewCount: 89
  },
  {
    id: '6',
    name: 'Slim Fit Chinos',
    brand: 'ChivoChinos',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=600&fit=crop'
    ],
    description: 'Modern slim-fit chinos made from premium cotton twill. Versatile and comfortable for any occasion.',
    category: 'men',
    sizes: ['30', '32', '34', '36', '38', '40'],
    colors: ['Khaki', 'Navy', 'Black', 'Olive'],
    rating: 4.6,
    reviewCount: 134,
    isNew: true
  },
  {
    id: '7',
    name: 'Casual Denim Jacket',
    brand: 'JacketJoe',
    price: 159.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5c?w=500&h=600&fit=crop'
    ],
    description: 'Classic denim jacket with modern styling. Perfect layering piece for any wardrobe.',
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Dark Denim', 'Light Denim', 'Black Denim'],
    rating: 4.5,
    reviewCount: 67,
    isSale: true
  },
  {
    id: '8',
    name: 'Performance Athletic Shorts',
    brand: 'SportFit',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=600&fit=crop'
    ],
    description: 'High-performance athletic shorts with moisture-wicking technology. Perfect for workouts and sports.',
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Gray', 'Red'],
    rating: 4.3,
    reviewCount: 112
  },

  // Kids Section
  {
    id: '9',
    name: 'Rainbow Striped T-Shirt',
    brand: 'KidsJoy',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1561131668-d2c290b1b0a5?w=500&h=600&fit=crop'
    ],
    description: 'Fun and colorful striped t-shirt perfect for active kids. Made from soft, comfortable cotton.',
    category: 'kids',
    sizes: ['2T', '3T', '4T', '5T', '6', '7', '8'],
    colors: ['Rainbow', 'Blue Stripe', 'Pink Stripe'],
    rating: 4.8,
    reviewCount: 203,
    isNew: true
  },
  {
    id: '10',
    name: 'Denim Overalls',
    brand: 'TinyTrends',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=500&h=600&fit=crop'
    ],
    description: 'Adorable denim overalls perfect for playtime. Adjustable straps and comfortable fit.',
    category: 'kids',
    sizes: ['12M', '18M', '2T', '3T', '4T', '5T'],
    colors: ['Light Denim', 'Dark Denim'],
    rating: 4.7,
    reviewCount: 85,
    isSale: true
  },
  {
    id: '11',
    name: 'Cozy Hoodie',
    brand: 'WarmKids',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&h=600&fit=crop'
    ],
    description: 'Super soft and warm hoodie perfect for cooler days. Features a fun design that kids love.',
    category: 'kids',
    sizes: ['2T', '3T', '4T', '5T', '6', '7', '8', '10'],
    colors: ['Gray', 'Pink', 'Blue', 'Purple'],
    rating: 4.6,
    reviewCount: 147
  },
  {
    id: '12',
    name: 'Sparkly Tutu Dress',
    brand: 'PrincessWear',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519457431-44c20e2aa9b6?w=500&h=600&fit=crop'
    ],
    description: 'Beautiful sparkly tutu dress perfect for special occasions and dress-up play.',
    category: 'kids',
    sizes: ['2T', '3T', '4T', '5T', '6', '7', '8'],
    colors: ['Pink', 'Purple', 'Blue', 'Gold'],
    rating: 4.9,
    reviewCount: 92
  }
];