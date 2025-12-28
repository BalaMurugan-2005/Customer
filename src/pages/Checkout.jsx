import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AddressSelect from '../components/checkout/AddressSelect';
import PaymentMethod from '../components/checkout/PaymentMethod';
import OrderReview from '../components/checkout/OrderReview';
import { FaLock, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, user } = useAuth();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [deliveryOption, setDeliveryOption] = useState({
    id: 'standard',
    name: 'Standard Delivery',
    estimate: '3-5 business days',
    price: 5.99
  });

  const addresses = [
    {
      id: 1,
      name: 'John Doe',
      phone: '+1 (555) 123-4567',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      isDefault: true
    },
    {
      id: 2,
      name: 'John Doe',
      phone: '+1 (555) 987-6543',
      street: '456 Park Avenue',
      city: 'Brooklyn',
      state: 'NY',
      zipCode: '11201',
      isDefault: false
    }
  ];

  const deliveryOptions = [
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

  const handleNextStep = () => {
    if (step === 1 && !address) {
      alert('Please select a delivery address');
      return;
    }
    if (step === 2 && !paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePlaceOrder = () => {
    // Handle order placement
    console.log('Placing order:', {
      address,
      paymentMethod,
      deliveryOption,
      cart
    });
    
    // Simulate order placement
    setTimeout(() => {
      navigate('/order-confirmation');
    }, 1000);
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Please Login to Checkout</h2>
        <button
          onClick={() => navigate('/login')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <button
          onClick={() => navigate('/products')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex justify-between items-center">
          {[1, 2, 3].map(stepNumber => (
            <div key={stepNumber} className="flex items-center">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold
                ${step >= stepNumber ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}
              `}>
                {step > stepNumber ? <FaCheckCircle /> : stepNumber}
              </div>
              <div className="ml-3">
                <div className={`font-semibold ${step >= stepNumber ? 'text-blue-600' : 'text-gray-600'}`}>
                  {stepNumber === 1 && 'Address'}
                  {stepNumber === 2 && 'Payment'}
                  {stepNumber === 3 && 'Review'}
                </div>
              </div>
              {stepNumber < 3 && (
                <div className={`
                  w-24 h-1 mx-4
                  ${step > stepNumber ? 'bg-blue-600' : 'bg-gray-300'}
                `} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {step === 1 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Delivery Address</h2>
              <AddressSelect
                addresses={addresses}
                selectedAddress={address}
                onSelect={setAddress}
                onAddNew={(newAddress) => {
                  // Handle adding new address
                  console.log('New address:', newAddress);
                }}
                onEdit={(address) => {
                  // Handle editing address
                  console.log('Edit address:', address);
                }}
              />
            </div>
          )}

          {step === 2 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
              
              {/* Delivery Options */}
              <div className="mb-8">
                <h3 className="font-semibold mb-4">Choose Delivery Option</h3>
                <div className="space-y-4">
                  {deliveryOptions.map(option => (
                    <div
                      key={option.id}
                      onClick={() => setDeliveryOption(option)}
                      className={`border rounded-lg p-4 cursor-pointer ${
                        deliveryOption.id === option.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-300 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-semibold">{option.name}</div>
                          <div className="text-sm text-gray-600">
                            Estimated delivery: {option.estimate}
                          </div>
                        </div>
                        <div className="font-bold">
                          {option.price === 0 ? 'FREE' : `$${option.price.toFixed(2)}`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <PaymentMethod
                selectedMethod={paymentMethod}
                onSelect={setPaymentMethod}
              />
            </div>
          )}

          {step === 3 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Review Your Order</h2>
              <OrderReview
                address={address}
                paymentMethod={paymentMethod}
                deliveryOption={deliveryOption}
              />
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>Subtotal ({cart.length} items):</span>
                <span>${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>{deliveryOption.price === 0 ? 'FREE' : `$${deliveryOption.price.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax:</span>
                <span>${(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>
                    ${(
                      cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) +
                      deliveryOption.price +
                      (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08)
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {step < 3 ? (
                <>
                  <button
                    onClick={handleNextStep}
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700"
                  >
                    Continue to {step === 1 ? 'Payment' : 'Review'}
                  </button>
                  <button
                    onClick={() => navigate(-1)}
                    className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-50"
                  >
                    <FaArrowLeft className="inline mr-2" />
                    Back
                  </button>
                </>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 flex items-center justify-center"
                >
                  <FaLock className="mr-2" />
                  Place Your Order
                </button>
              )}
            </div>

            <div className="mt-6 text-sm text-gray-600">
              <p className="mb-2">
                By placing your order, you agree to our Terms of Service and Privacy Policy.
              </p>
              <p>
                Need help? <a href="/support" className="text-blue-600 hover:underline">Contact Support</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;