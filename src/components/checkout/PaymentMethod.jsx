import React, { useState } from 'react';
import { FaCreditCard, FaPaypal, FaMoneyBillWave, FaWallet } from 'react-icons/fa';

const PaymentMethod = ({ selectedMethod, onSelect }) => {
  const paymentMethods = [
    {
      id: 'credit_card',
      name: 'Credit/Debit Card',
      icon: <FaCreditCard className="text-2xl" />,
      description: 'Pay with Visa, Mastercard, or other cards'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: <FaPaypal className="text-2xl text-blue-600" />,
      description: 'Fast, easy, and secure payment'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: <FaMoneyBillWave className="text-2xl text-green-600" />,
      description: 'Pay when you receive the order'
    },
    {
      id: 'wallet',
      name: 'Amazon Wallet',
      icon: <FaWallet className="text-2xl text-yellow-600" />,
      description: 'Use your Amazon Wallet balance'
    }
  ];

  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Select Payment Method</h3>
      
      {/* Payment Methods */}
      <div className="space-y-4">
        {paymentMethods.map(method => (
          <div
            key={method.id}
            onClick={() => onSelect(method.id)}
            className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
              selectedMethod === method.id
                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className="text-gray-700">
                {method.icon}
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{method.name}</h4>
                  {selectedMethod === method.id && (
                    <span className="text-green-600 text-sm">✓ Selected</span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{method.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Credit Card Form */}
      {selectedMethod === 'credit_card' && (
        <div className="border rounded-lg p-6 bg-gray-50 mt-4">
          <h4 className="font-semibold mb-4">Enter Card Details</h4>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card Number *
              </label>
              <input
                type="text"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                className="w-full p-3 border rounded"
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cardholder Name *
              </label>
              <input
                type="text"
                value={cardDetails.name}
                onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                className="w-full p-3 border rounded"
                placeholder="JOHN DOE"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date *
                </label>
                <input
                  type="text"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                  className="w-full p-3 border rounded"
                  placeholder="MM/YY"
                  maxLength="5"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVV *
                </label>
                <input
                  type="text"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                  className="w-full p-3 border rounded"
                  placeholder="123"
                  maxLength="4"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="saveCard" className="rounded" />
              <label htmlFor="saveCard" className="text-sm text-gray-700">
                Save this card for future purchases
              </label>
            </div>
          </form>
        </div>
      )}

      {/* Security Notice */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center space-x-3">
          <div className="text-green-600">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-green-800">Secure Payment</p>
            <p className="text-sm text-green-700">
              Your payment information is encrypted and secure. We don't share your details with third parties.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;