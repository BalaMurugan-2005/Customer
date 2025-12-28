import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaPrint, FaDownload, FaShareAlt, FaUndo, FaTimesCircle, FaBox, FaTruck, FaCheckCircle } from 'react-icons/fa';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState({
    id: id,
    date: '2024-01-15',
    total: 245.99,
    subtotal: 229.99,
    shipping: 5.99,
    tax: 10.01,
    status: 'delivered',
    shippingAddress: {
      name: 'John Doe',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      phone: '+1 (555) 123-4567'
    },
    paymentMethod: 'Credit Card ending in 4242',
    items: [
      {
        id: 1,
        name: 'Wireless Bluetooth Headphones',
        price: 129.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
        status: 'delivered'
      },
      {
        id: 2,
        name: 'Phone Case',
        price: 24.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&h=200&fit=crop',
        status: 'delivered'
      },
      {
        id: 3,
        name: 'Screen Protector',
        price: 9.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1566793849773-e1375992cd59?w=200&h=200&fit=crop',
        status: 'delivered'
      }
    ],
    tracking: [
      {
        date: '2024-01-15',
        time: '10:30 AM',
        status: 'Order Placed',
        description: 'Your order has been received'
      },
      {
        date: '2024-01-15',
        time: '2:45 PM',
        status: 'Processing',
        description: 'Your order is being prepared'
      },
      {
        date: '2024-01-16',
        time: '9:15 AM',
        status: 'Shipped',
        description: 'Your order has been shipped'
      },
      {
        date: '2024-01-18',
        time: '3:30 PM',
        status: 'Delivered',
        description: 'Your order has been delivered'
      }
    ]
  });

  const handlePrintInvoice = () => {
    window.print();
  };

  const handleDownloadInvoice = () => {
    alert('Invoice download started');
  };

  const handleShareOrder = () => {
    if (navigator.share) {
      navigator.share({
        title: `Order #${order.id}`,
        text: `Check out my order #${order.id} from AmazonClone`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Order link copied to clipboard!');
    }
  };

  const handleReturnItem = (itemId) => {
    if (window.confirm('Are you sure you want to return this item?')) {
      // Handle return logic
      console.log(`Returning item ${itemId}`);
    }
  };

  const handleCancelOrder = () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      // Handle cancellation logic
      setOrder({ ...order, status: 'cancelled' });
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return <FaBox className="text-blue-500" />;
      case 'shipped':
        return <FaTruck className="text-yellow-500" />;
      case 'delivered':
        return <FaCheckCircle className="text-green-500" />;
      case 'cancelled':
        return <FaTimesCircle className="text-red-500" />;
      default:
        return <FaBox className="text-gray-500" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Order Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <button
            onClick={() => navigate('/orders')}
            className="text-blue-600 hover:text-blue-800 mb-4"
          >
            ← Back to Orders
          </button>
          <h1 className="text-3xl font-bold">Order #{order.id}</h1>
          <p className="text-gray-600 mt-2">
            Placed on {order.date} | {order.items.length} items
          </p>
        </div>
        
        <div className="flex space-x-3 mt-4 md:mt-0">
          <button
            onClick={handlePrintInvoice}
            className="flex items-center border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
          >
            <FaPrint className="mr-2" />
            Print Invoice
          </button>
          <button
            onClick={handleDownloadInvoice}
            className="flex items-center border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
          >
            <FaDownload className="mr-2" />
            Download
          </button>
          <button
            onClick={handleShareOrder}
            className="flex items-center border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
          >
            <FaShareAlt className="mr-2" />
            Share
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Order Items */}
        <div className="lg:col-span-2">
          {/* Order Status */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                {getStatusIcon(order.status)}
                <div>
                  <h3 className="font-bold text-xl">
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </h3>
                  <p className="text-gray-600">
                    {order.status === 'delivered' 
                      ? `Delivered on ${order.tracking[order.tracking.length - 1].date}`
                      : 'Expected delivery soon'}
                  </p>
                </div>
              </div>
              
              {order.status === 'processing' && (
                <button
                  onClick={handleCancelOrder}
                  className="border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50"
                >
                  Cancel Order
                </button>
              )}
            </div>

            {/* Tracking Timeline */}
            <div className="relative">
              {order.tracking.map((step, index) => (
                <div key={index} className="flex items-start mb-6">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between">
                      <h4 className="font-semibold">{step.status}</h4>
                      <span className="text-sm text-gray-600">{step.date} {step.time}</span>
                    </div>
                    <p className="text-gray-600 mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-6">Order Items</h3>
            <div className="space-y-6">
              {order.items.map(item => (
                <div key={item.id} className="flex items-center border-b pb-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="ml-6 flex-grow">
                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="text-gray-600 mt-1">Quantity: {item.quantity}</p>
                    <p className="font-bold mt-2">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    {order.status === 'delivered' && (
                      <button
                        onClick={() => handleReturnItem(item.id)}
                        className="mt-3 text-blue-600 hover:text-blue-800 flex items-center"
                      >
                        <FaUndo className="mr-2" />
                        Return Item
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Order Summary */}
        <div>
          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h3 className="font-bold text-xl mb-6">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping:</span>
                <span>${order.shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax:</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h3 className="font-bold text-xl mb-4">Shipping Address</h3>
            <div className="space-y-2">
              <p className="font-semibold">{order.shippingAddress.name}</p>
              <p className="text-gray-600">{order.shippingAddress.street}</p>
              <p className="text-gray-600">
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
              </p>
              <p className="text-gray-600">Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">Payment Method</h3>
            <p className="text-gray-600">{order.paymentMethod}</p>
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                Payment completed successfully on {order.date}
              </p>
            </div>
          </div>

          {/* Need Help */}
          <div className="mt-6 p-6 bg-blue-50 border border-blue-200 rounded-xl">
            <h4 className="font-semibold mb-2">Need Help with Your Order?</h4>
            <p className="text-sm text-gray-600 mb-4">
              Contact our customer support for assistance.
            </p>
            <button
              onClick={() => navigate('/support')}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;