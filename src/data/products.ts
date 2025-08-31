import { Product } from '@/types/product';
import headphonesImg from '@/assets/headphones.jpg';
import laptopImg from '@/assets/laptop.jpg';
import smartwatchImg from '@/assets/smartwatch.jpg';
import cameraImg from '@/assets/camera.jpg';
import smartphoneImg from '@/assets/smartphone.jpg';
import keyboardImg from '@/assets/keyboard.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Noise-Canceling Headphones',
    price: 299.99,
    originalPrice: 399.99,
    image: headphonesImg,
    rating: 4.8,
    reviewCount: 1247,
    category: 'Electronics',
    description: 'Experience premium sound quality with industry-leading noise cancellation technology.',
    features: ['Active Noise Canceling', '30-hour Battery Life', 'Quick Charge', 'Premium Build Quality'],
    inStock: true,
    shipping: 'free',
    prime: true
  },
  {
    id: '2',
    name: 'Ultra-Slim Laptop Pro 15"',
    price: 1299.99,
    originalPrice: 1499.99,
    image: laptopImg,
    rating: 4.7,
    reviewCount: 892,
    category: 'Computers',
    description: 'Powerful performance meets elegant design in this ultra-portable laptop.',
    features: ['Intel i7 Processor', '16GB RAM', '512GB SSD', 'Retina Display'],
    inStock: true,
    shipping: 'free',
    prime: true
  },
  {
    id: '3',
    name: 'Smart Fitness Watch Series X',
    price: 399.99,
    image: smartwatchImg,
    rating: 4.6,
    reviewCount: 2156,
    category: 'Wearables',
    description: 'Track your fitness goals with advanced health monitoring and smart features.',
    features: ['Health Monitoring', 'GPS Tracking', 'Water Resistant', '7-day Battery'],
    inStock: true,
    shipping: 'free',
    prime: true
  },
  {
    id: '4',
    name: 'Professional DSLR Camera Kit',
    price: 899.99,
    originalPrice: 1099.99,
    image: cameraImg,
    rating: 4.9,
    reviewCount: 543,
    category: 'Photography',
    description: 'Capture stunning photos and videos with this professional-grade camera system.',
    features: ['24MP Sensor', '4K Video', 'Dual Lens Kit', 'Professional Controls'],
    inStock: true,
    shipping: 'free',
    prime: true
  },
  {
    id: '5',
    name: 'Latest Smartphone Pro Max',
    price: 1199.99,
    image: smartphoneImg,
    rating: 4.8,
    reviewCount: 3421,
    category: 'Mobile',
    description: 'The most advanced smartphone with cutting-edge technology and premium design.',
    features: ['A17 Pro Chip', 'Triple Camera System', '5G Ready', 'All-Day Battery'],
    inStock: true,
    shipping: 'free',
    prime: true
  },
  {
    id: '6',
    name: 'Mechanical Gaming Keyboard RGB',
    price: 149.99,
    originalPrice: 199.99,
    image: keyboardImg,
    rating: 4.7,
    reviewCount: 1834,
    category: 'Gaming',
    description: 'Enhance your gaming experience with this premium mechanical keyboard.',
    features: ['Mechanical Switches', 'RGB Lighting', 'Programmable Keys', 'Durable Build'],
    inStock: true,
    shipping: 'free',
    prime: true
  }
];

export const categories = [
  { id: 'electronics', name: 'Electronics', icon: '🎧' },
  { id: 'computers', name: 'Computers', icon: '💻' },
  { id: 'wearables', name: 'Wearables', icon: '⌚' },
  { id: 'photography', name: 'Photography', icon: '📷' },
  { id: 'mobile', name: 'Mobile', icon: '📱' },
  { id: 'gaming', name: 'Gaming', icon: '🎮' }
];