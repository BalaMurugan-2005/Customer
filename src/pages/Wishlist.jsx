import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/product/ProductCard';
import { FaHeart, FaShoppingCart, FaTrash, FaRegSadTear } from 'react-icons/fa';

const Wishlist = () => {
  const { wishlist, addToCart, removeFromWishlist } = useAuth();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleMoveAllToCart = () => {
    wishlist.forEach(product => addToCart(product));
  };

  const handleRemoveAll = () => {
    if (window.confirm('Are you sure you want to remove all items from your wishlist?')) {
      wishlist.forEach(product => removeFromWishlist(product.id));
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <FaHeart className="text-6xl text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Your Wishlist is Empty</h2>
          <p className="text-gray-600 mb-8">
            Save items you love for later. Click the heart icon on any product to add it here.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            <FaShoppingCart className="mr-2" />
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <p className="text-gray-600 mt-2">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={handleMoveAllToCart}
            className="flex items-center bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg"
          >
            <FaShoppingCart className="mr-2" />
            Add All to Cart
          </button>
          <button
            onClick={handleRemoveAll}
            className="flex items-center border border-red-300 hover:bg-red-50 text-red-600 font-semibold px-4 py-2 rounded-lg"
          >
            <FaTrash className="mr-2" />
            Remove All
          </button>
        </div>
      </div>

      {/* Wishlist Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map(product => (
          <div key={product.id} className="relative group">
            <ProductCard product={product} />
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="bg-white p-2 rounded-full shadow hover:bg-gray-100"
                title="Remove from wishlist"
              >
                <FaTrash className="text-red-500" />
              </button>
            </div>
            <div className="mt-2">
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center"
              >
                <FaShoppingCart className="mr-2" />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recently Viewed */}
      {wishlist.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Add recommended products here */}
          </div>
        </div>
      )}
    </div>
  );
};

export default Wishlist;