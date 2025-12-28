import React from 'react';
import { useAuth } from '../../context/AuthContext';

const OrderReview = ({ address, paymentMethod, deliveryOption }) => {
  const { cart } = useAuth();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = deliveryOption?.price || (subtotal > 50 ? 0 : 5.99);
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Review Your Order</h3>
      
      {/* Shipping Address */}
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold mb-2">Shipping Address</h4>
        {address ? (
          <div>
            <p className="text-gray-800">{address.name}</p>
            <p className="text-gray-600">{address.street}</p>
            <p className="text-gray-600">{address.city}, {address.state} {address.zipCode}</p>
            <p className="text-gray-600">Phone: {address.phone}</p>
          </div>
        ) : (
          <p className="text-red-600">Please select a shipping address</p>
        )}
      </div>

      {/* Payment Method */}
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold mb-2">Payment Method</h4>
        <p className="text-gray-800">
          {paymentMethod === 'credit_card' && 'Credit/Debit Card'}
          {paymentMethod === 'paypal' && 'PayPal'}
          {paymentMethod === 'cod' && 'Cash on Delivery'}
          {paymentMethod === 'wallet' && 'Amazon Wallet'}
        </p>
      </div>

      {/* Delivery Option */}
      {deliveryOption && (
        <div className="border rounded-lg p-4">
          <h4 className="font-semibold mb-2">Delivery Option</h4>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-800">{deliveryOption.name}</p>
              <p className="text-sm text-gray-600">
                Estimated delivery: {deliveryOption.estimate}
              </p>
            </div>
            <span className="font-semibold">
              {deliveryOption.price === 0 ? 'FREE' : `$${deliveryOption.price.toFixed(2)}`}
            </span>
          </div>
        </div>
      )}

      {/* Order Items */}
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold mb-4">Order Items</h4>
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <p className="text-sm text-gray-600">
                  ${item.price.toFixed(2)} each
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="border rounded-lg p-4">
        <h4 className="font-semibold mb-4">Order Summary</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Items ({cart.length}):</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping & handling:</span>
            <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Estimated tax:</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between text-lg font-bold">
              <span>Order Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="text-sm text-gray-600">
        <p className="mb-2">
          By placing your order, you agree to AmazonClone's 
          <a href="#" className="text-blue-600 hover:underline ml-1">Terms and Conditions</a>
        </p>
        <p>
          Need help? 
          <a href="/support" className="text-blue-600 hover:underline ml-1">
            Contact Customer Service
          </a>
        </p>
      </div>
    </div>
  );
};

export default OrderReview;