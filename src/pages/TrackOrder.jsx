import React, { useState } from 'react';
import { FaSearch, FaBox, FaTruck, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';

const TrackOrder = () => {
  const [trackingId, setTrackingId] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [estimatedDelivery, setEstimatedDelivery] = useState('January 20, 2024');
  const [currentLocation, setCurrentLocation] = useState({
    city: 'New York',
    status: 'In transit',
    time: '2:30 PM'
  });

  const trackingSteps = [
    {
      id: 1,
      title: 'Order Placed',
      description: 'Your order has been received',
      date: 'Jan 15, 2024',
      time: '10:30 AM',
      completed: true
    },
    {
      id: 2,
      title: 'Processing',
      description: 'Your order is being prepared',
      date: 'Jan 15, 2024',
      time: '2:45 PM',
      completed: true
    },
    {
      id: 3,
      title: 'Shipped',
      description: 'Your order has been shipped',
      date: 'Jan 16, 2024',
      time: '9:15 AM',
      completed: true
    },
    {
      id: 4,
      title: 'Out for Delivery',
      description: 'Your order is out for delivery',
      date: 'Jan 18, 2024',
      time: '8:30 AM',
      completed: false
    },
    {
      id: 5,
      title: 'Delivered',
      description: 'Your order has been delivered',
      date: estimatedDelivery,
      time: 'Expected by 9:00 PM',
      completed: false
    }
  ];

  const handleTrackOrder = (e) => {
    e.preventDefault();
    if (!trackingId.trim()) {
      alert('Please enter a tracking ID');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setOrder({
        id: trackingId,
        status: 'shipped',
        items: [
          { name: 'Wireless Headphones', quantity: 1 },
          { name: 'Phone Case', quantity: 2 }
        ],
        destination: '123 Main St, New York, NY 10001'
      });
      setLoading(false);
    }, 1000);
  };

  const getStatusIcon = (step) => {
    if (step.completed) {
      return <FaCheckCircle className="text-green-500" />;
    }
    switch (step.title) {
      case 'Order Placed':
      case 'Processing':
        return <FaBox className="text-blue-500" />;
      case 'Shipped':
      case 'Out for Delivery':
        return <FaTruck className="text-yellow-500" />;
      case 'Delivered':
        return <FaCheckCircle className="text-green-500" />;
      default:
        return <FaBox className="text-gray-500" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
      <p className="text-gray-600 mb-8">
        Enter your tracking number to check the status of your delivery
      </p>

      {/* Tracking Input */}
      <div className="max-w-2xl mx-auto mb-12">
        <form onSubmit={handleTrackOrder} className="bg-white rounded-xl shadow-lg p-6">
          <div className="mb-4">
            <label htmlFor="trackingId" className="block text-sm font-medium text-gray-700 mb-2">
              Tracking Number
            </label>
            <div className="relative">
              <input
                type="text"
                id="trackingId"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter tracking number (e.g., TRK123456789)"
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Tracking...' : 'Track'}
              </button>
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            <p>You can find your tracking number in:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Your order confirmation email</li>
              <li>Your account's order details page</li>
              <li>The shipping confirmation email from the carrier</li>
            </ul>
          </div>
        </form>
      </div>

      {/* Tracking Results */}
      {order && (
        <div className="max-w-6xl mx-auto">
          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-gray-600 mb-2">Tracking Number</h3>
                <p className="text-xl font-bold">{order.id}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-600 mb-2">Status</h3>
                <div className="flex items-center">
                  <FaTruck className="text-yellow-500 mr-2" />
                  <span className="text-xl font-bold">Shipped</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-600 mb-2">Estimated Delivery</h3>
                <p className="text-xl font-bold">{estimatedDelivery}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Tracking Timeline */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-6">Delivery Progress</h3>
                
                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  
                  {trackingSteps.map((step, index) => (
                    <div key={step.id} className="flex items-start mb-8 relative">
                      <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center z-10 ${
                        step.completed ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {getStatusIcon(step)}
                      </div>
                      <div className="ml-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-lg">{step.title}</h4>
                            <p className="text-gray-600 mt-1">{step.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{step.date}</p>
                            <p className="text-sm text-gray-600">{step.time}</p>
                          </div>
                        </div>
                        
                        {step.completed && index < trackingSteps.length - 1 && (
                          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-sm text-green-800">
                              ✓ Completed successfully
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order & Delivery Details */}
            <div>
              {/* Current Location */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <div className="flex items-center mb-4">
                  <FaMapMarkerAlt className="text-blue-500 mr-2" />
                  <h3 className="text-lg font-bold">Current Location</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">City</p>
                    <p className="font-semibold">{currentLocation.city}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="font-semibold text-yellow-600">{currentLocation.status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Last Updated</p>
                    <p className="font-semibold">Today, {currentLocation.time}</p>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Order Details</h3>
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-600">{item.name}</span>
                      <span className="font-semibold">x{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Delivery Address</h3>
                <div className="space-y-2">
                  <p className="text-gray-600">{order.destination}</p>
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      📦 Package will be left at the front door if no one is available
                    </p>
                  </div>
                </div>
              </div>

              {/* Support */}
              <div className="mt-6 p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <h4 className="font-semibold mb-2">Need Help?</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Contact our delivery support team for assistance.
                </p>
                <div className="space-y-2">
                  <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-white">
                    Report an Issue
                  </button>
                  <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-white">
                    Change Delivery Options
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Section */}
      {!order && (
        <div className="max-w-4xl mx-auto mt-12">
          <h3 className="text-2xl font-bold mb-6">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold mb-2">When will my order be delivered?</h4>
              <p className="text-gray-600">
                Delivery times vary based on your location and the shipping method chosen. 
                You can check the estimated delivery date in your order confirmation email.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold mb-2">Can I change my delivery address?</h4>
              <p className="text-gray-600">
                You can change your delivery address before the order is shipped. 
                Once shipped, you may need to contact the carrier directly.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold mb-2">What if I'm not available for delivery?</h4>
              <p className="text-gray-600">
                The delivery person will attempt delivery 3 times. After that, 
                the package will be returned to the nearest pickup location.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;