import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaTrash, FaHeart, FaPlus, FaMinus } from 'react-icons/fa';

const CartItem = ({ item }) => {
  const { updateCartQuantity, removeFromCart, addToWishlist } = useAuth();

  const handleQuantityChange = (change) => {
    const newQuantity = item.quantity + change;
    if (newQuantity > 0) {
      updateCartQuantity(item.id, newQuantity);
    }
  };

  const handleMoveToWishlist = () => {
    removeFromCart(item.id);
    addToWishlist(item);
  };

  const totalPrice = item.price * item.quantity;

  return (
    <div className="flex items-center p-4 border-b">
      {/* Product Image */}
      <div className="w-24 h-24 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded"
        />
      </div>

      {/* Product Details */}
      <div className="flex-grow ml-4">
        <Link to={`/product/${item.id}`}>
          <h3 className="font-semibold text-gray-800 hover:text-blue-600">
            {item.name}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-600 mt-1">Sold by: {item.seller || 'Amazon'}</p>
        
        <div className="flex items-center mt-2">
          <span className="text-lg font-bold text-gray-900">
            ${item.price.toFixed(2)}
          </span>
          {item.originalPrice && (
            <span className="ml-2 text-sm text-gray-500 line-through">
              ${item.originalPrice.toFixed(2)}
            </span>
          )}
          {item.discount && (
            <span className="ml-2 text-sm text-green-600">
              Save ${(item.originalPrice - item.price).toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <p className="text-sm text-green-600 mt-1">
          ✓ In Stock
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="mx-8">
        <div className="flex items-center border rounded">
          <button
            onClick={() => handleQuantityChange(-1)}
            className="px-3 py-1 hover:bg-gray-100"
            disabled={item.quantity <= 1}
          >
            <FaMinus className="text-sm" />
          </button>
          <span className="px-4 py-1 border-x">{item.quantity}</span>
          <button
            onClick={() => handleQuantityChange(1)}
            className="px-3 py-1 hover:bg-gray-100"
          >
            <FaPlus className="text-sm" />
          </button>
        </div>
      </div>

      {/* Total Price & Actions */}
      <div className="text-right">
        <div className="text-xl font-bold text-gray-900">
          ${totalPrice.toFixed(2)}
        </div>
        
        <div className="flex space-x-4 mt-2">
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-600 hover:text-red-800 text-sm flex items-center"
            title="Remove"
          >
            <FaTrash className="mr-1" />
            Remove
          </button>
          <button
            onClick={handleMoveToWishlist}
            className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
            title="Save for later"
          >
            <FaHeart className="mr-1" />
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;