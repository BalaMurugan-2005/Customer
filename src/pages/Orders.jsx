import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBox, FaTruck, FaCheckCircle, FaTimesCircle, FaUndo, FaEye } from 'react-icons/fa';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [orders, setOrders] = useState([
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      total: 245.99,
      status: 'delivered',
      items: 3,
      deliveryDate: '2024-01-18',
      trackingId: 'TRK123456789'
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-10',
      total: 89.50,
      status: 'processing',
      items: 2,
      deliveryDate: '2024-01-20',
      trackingId: 'TRK987654321'
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-05',
      total: 150.75,
      status: 'shipped',
      items: 1,
      deliveryDate: '2024-01-12',
      trackingId: 'TRK456123789'
    },
    {
      id: 'ORD-2024-004',
      date: '2023-12-28',
      total: 320.25,
      status: 'cancelled',
      items: 4,
      deliveryDate: '2024-01-05',
      trackingId: 'TRK789123456'
    },
    {
      id: 'ORD-2024-005',
      date: '2023-12-20',
      total: 75.99,
      status: 'delivered',
      items: 1,
      deliveryDate: '2023-12-24',
      trackingId: 'TRK654987321'
    }
  ]);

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
      case 'returned':
        return <FaUndo className="text-purple-500" />;
      default:
        return <FaBox className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-yellow-100 text-yellow-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'returned':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  const handleCancelOrder = (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: 'cancelled' } : order
      ));
    }
  };

  const handleReturnOrder = (orderId) => {
    if (window.confirm('Are you sure you want to return this order?')) {
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: 'returned' } : order
      ));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {/* Tabs */}
      <div className="flex space-x-1 border-b mb-8">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 font-semibold ${activeTab === 'all' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
        >
          All Orders
        </button>
        <button
          onClick={() => setActiveTab('processing')}
          className={`px-4 py-2 font-semibold ${activeTab === 'processing' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
        >
          Processing
        </button>
        <button
          onClick={() => setActiveTab('shipped')}
          className={`px-4 py-2 font-semibold ${activeTab === 'shipped' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
        >
          Shipped
        </button>
        <button
          onClick={() => setActiveTab('delivered')}
          className={`px-4 py-2 font-semibold ${activeTab === 'delivered' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
        >
          Delivered
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12">
          <FaBox className="text-6xl text-gray-300 mx-auto mb-6" />
          <h3 className="text-xl font-semibold mb-2">No orders found</h3>
          <p className="text-gray-600 mb-8">
            You haven't placed any orders yet.
          </p>
          <Link
            to="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Order Header */}
              <div className="p-6 border-b">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(order.status)}
                      <div>
                        <h3 className="font-bold text-lg">Order #{order.id}</h3>
                        <p className="text-gray-600">Placed on {order.date}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 md:mt-0">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Order Summary</h4>
                    <p className="text-gray-600">{order.items} item{order.items > 1 ? 's' : ''}</p>
                    <p className="text-lg font-bold mt-2">${order.total.toFixed(2)}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Delivery</h4>
                    <p className="text-gray-600">Estimated: {order.deliveryDate}</p>
                    <p className="text-sm text-gray-500">Tracking: {order.trackingId}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Actions</h4>
                    <div className="flex space-x-2">
                      <Link
                        to={`/orders/${order.id}`}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center"
                      >
                        <FaEye className="mr-2" />
                        View Details
                      </Link>
                      
                      {order.status === 'processing' && (
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="flex-1 border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50"
                        >
                          Cancel
                        </button>
                      )}
                      
                      {order.status === 'delivered' && (
                        <button
                          onClick={() => handleReturnOrder(order.id)}
                          className="flex-1 border border-purple-300 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50"
                        >
                          Return
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Order Statistics */}
      {orders.length > 0 && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-blue-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-blue-600">{orders.length}</div>
            <p className="text-gray-600 mt-2">Total Orders</p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-green-600">
              {orders.filter(o => o.status === 'delivered').length}
            </div>
            <p className="text-gray-600 mt-2">Delivered</p>
          </div>
          <div className="bg-yellow-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-yellow-600">
              {orders.filter(o => o.status === 'processing' || o.status === 'shipped').length}
            </div>
            <p className="text-gray-600 mt-2">In Progress</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-xl text-center">
            <div className="text-3xl font-bold text-purple-600">
              {orders.filter(o => o.status === 'cancelled' || o.status === 'returned').length}
            </div>
            <p className="text-gray-600 mt-2">Cancelled/Returned</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;