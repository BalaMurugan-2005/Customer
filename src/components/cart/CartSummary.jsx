import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const CartSummary = ({ items }) => {
  const { cart } = useAuth();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;
  const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const savings = cart.reduce((sum, item) => {
    if (item.originalPrice) {
      return sum + ((item.originalPrice - item.price) * item.quantity);
    }
    return sum;
  }, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <span>Items ({itemsCount}):</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between">
          <span>Shipping & handling:</span>
          <span className={shipping === 0 ? 'text-green-600' : ''}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>Estimated tax:</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        
        {savings > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Your savings:</span>
            <span>-${savings.toFixed(2)}</span>
          </div>
        )}
        
        <div className="border-t pt-3">
          <div className="flex justify-between text-lg font-bold">
            <span>Order total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
        
        {shipping > 0 && (
          <div className="text-sm text-green-600">
            Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!
          </div>
        )}
      </div>
      
      <div className="mt-6 space-y-3">
        <Link
          to="/checkout"
          className="block w-full bg-yellow-400 hover:bg-yellow-500 text-center text-black font-semibold py-3 rounded"
        >
          Proceed to Checkout
        </Link>
        
        <Link
          to="/products"
          className="block w-full border border-blue-600 text-blue-600 hover:bg-blue-50 text-center font-semibold py-3 rounded"
        >
          Continue Shopping
        </Link>
      </div>
      
      <div className="mt-6 text-sm text-gray-600">
        <h4 className="font-semibold mb-2">Secure checkout</h4>
        <p>Your payment information is protected with 256-bit SSL encryption</p>
      </div>
    </div>
  );
};

export default CartSummary;