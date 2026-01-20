export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  weight: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  productCount: number;
  image: string;
}

export const categories: Category[] = [
  { id: 'spices', name: 'Spices & Masalas', icon: '🌶️', productCount: 24, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },
  { id: 'snacks', name: 'Ready Snacks', icon: '🍿', productCount: 18, image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400' },
  { id: 'pickles', name: 'Pickles & Chutneys', icon: '🥒', productCount: 12, image: 'https://images.unsplash.com/photo-1589135233689-630c7f05b027?w=400' },
  { id: 'sweets', name: 'Traditional Sweets', icon: '🍬', productCount: 15, image: 'https://images.unsplash.com/photo-1548714428-a30f5d3a5a21?w=400' },
  { id: 'beverages', name: 'Beverages', icon: '🍵', productCount: 10, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
  { id: 'healthy', name: 'Health Foods', icon: '🥗', productCount: 20, image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Garam Masala',
    description: 'Premium blend of 15 aromatic spices for authentic Indian cuisine',
    price: 249,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400',
    category: 'spices',
    rating: 4.8,
    reviews: 234,
    inStock: true,
    isBestSeller: true,
    weight: '200g',
  },
  {
    id: '2',
    name: 'Crispy Namkeen Mix',
    description: 'Crunchy and savory traditional Indian snack mix',
    price: 149,
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400',
    category: 'snacks',
    rating: 4.6,
    reviews: 189,
    inStock: true,
    isNew: true,
    weight: '400g',
  },
  {
    id: '3',
    name: 'Mango Pickle Premium',
    description: 'Traditional recipe mango pickle with authentic taste',
    price: 199,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1589135233689-630c7f05b027?w=400',
    category: 'pickles',
    rating: 4.9,
    reviews: 312,
    inStock: true,
    isBestSeller: true,
    weight: '500g',
  },
  {
    id: '4',
    name: 'Kaju Katli Box',
    description: 'Premium cashew fudge with silver leaf finishing',
    price: 549,
    image: 'https://images.unsplash.com/photo-1548714428-a30f5a5a21?w=400',
    category: 'sweets',
    rating: 4.7,
    reviews: 156,
    inStock: true,
    weight: '500g',
  },
  {
    id: '5',
    name: 'Masala Chai Blend',
    description: 'Aromatic tea blend with cardamom, ginger & cinnamon',
    price: 329,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
    category: 'beverages',
    rating: 4.8,
    reviews: 278,
    inStock: true,
    isNew: true,
    weight: '250g',
  },
  {
    id: '6',
    name: 'Organic Quinoa',
    description: 'High protein superfood grain, gluten-free',
    price: 399,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400',
    category: 'healthy',
    rating: 4.5,
    reviews: 98,
    inStock: true,
    weight: '500g',
  },
  {
    id: '7',
    name: 'Turmeric Powder',
    description: 'Pure organic turmeric with high curcumin content',
    price: 179,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400',
    category: 'spices',
    rating: 4.7,
    reviews: 445,
    inStock: true,
    isBestSeller: true,
    weight: '200g',
  },
  {
    id: '8',
    name: 'Mixed Dry Fruits',
    description: 'Premium selection of almonds, cashews, raisins & more',
    price: 699,
    originalPrice: 849,
    image: 'https://images.unsplash.com/photo-1543158181-e6f9f6712055?w=400',
    category: 'healthy',
    rating: 4.9,
    reviews: 567,
    inStock: true,
    isBestSeller: true,
    weight: '1kg',
  },
];

export const testimonials = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Mumbai',
    comment: 'The quality of spices is exceptional! My dishes have never tasted better.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    location: 'Delhi',
    comment: 'Fast delivery and excellent packaging. The pickles are just like homemade!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  },
  {
    id: '3',
    name: 'Anita Patel',
    location: 'Ahmedabad',
    comment: 'Best online store for authentic Indian food products. Highly recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
  },
];
