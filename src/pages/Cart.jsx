import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import { FaShoppingCart, FaArrowRight, FaRegSadTear } from 'react-icons/fa';

const Cart = () => {
  const { cart } = useAuth();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <FaRegSadTear className="text-6xl text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            <FaShoppingCart className="mr-2" />
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">
                  {cartItemsCount} {cartItemsCount === 1 ? 'Item' : 'Items'} in Cart
                </h2>
                <Link
                  to="/products"
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
            
            <div>
              {cart.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            
            <div className="p-6 border-t">
              <div className="flex justify-between items-center">
                <div className="text-lg">
                  Subtotal ({cartItemsCount} items):{' '}
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => navigate('/checkout')}
                  className="flex items-center bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-lg"
                >
                  Proceed to Checkout
                  <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Save for Later */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4">Frequently Bought Together</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {/* Add recommended products here */}
            </div>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="lg:w-1/3">
          <CartSummary items={cart} />
          
          {/* Promo Code */}
          <div className="bg-white p-6 rounded-xl shadow-md mt-6">
            <h3 className="font-semibold mb-3">Apply Promo Code</h3>
            <div className="flex">
              <input
                type="text"
                placeholder="Enter promo code"
                className="flex-grow p-3 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-gray-800 text-white px-6 py-3 rounded-r-lg hover:bg-gray-900">
                Apply
              </button>
            </div>
          </div>
          
          {/* Security */}
          <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-center">
              <div className="text-green-600 mr-3">
                <FaShoppingCart className="text-2xl" />
              </div>
              <div>
                <p className="font-semibold">Safe & Secure Checkout</p>
                <p className="text-sm text-gray-600 mt-1">
                  Your payment information is protected with 256-bit SSL encryption
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;