export const ORDER_STATUS = {
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  RETURNED: 'returned'
};

export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  PAYPAL: 'paypal',
  COD: 'cod',
  WALLET: 'wallet'
};

export const DELIVERY_OPTIONS = [
  {
    id: 'standard',
    name: 'Standard Delivery',
    estimate: '3-5 business days',
    price: 5.99
  },
  {
    id: 'express',
    name: 'Express Delivery',
    estimate: '1-2 business days',
    price: 12.99
  },
  {
    id: 'free',
    name: 'Free Delivery',
    estimate: '5-7 business days',
    price: 0
  }
];

export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'fashion', name: 'Fashion', icon: '👕' },
  { id: 'home', name: 'Home & Kitchen', icon: '🏠' },
  { id: 'books', name: 'Books', icon: '📚' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'beauty', name: 'Beauty', icon: '💄' },
  { id: 'toys', name: 'Toys', icon: '🧸' }
];

export const SUPPORT_CATEGORIES = [
  { id: 'order', label: 'Order Issues', icon: '📦' },
  { id: 'delivery', label: 'Delivery & Shipping', icon: '🚚' },
  { id: 'returns', label: 'Returns & Refunds', icon: '↩️' },
  { id: 'account', label: 'Account Issues', icon: '👤' },
  { id: 'payment', label: 'Payment Problems', icon: '💳' },
  { id: 'technical', label: 'Technical Support', icon: '🔧' },
  { id: 'general', label: 'General Inquiry', icon: '❓' }
];