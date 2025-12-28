import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  FaUser, 
  FaShoppingCart, 
  FaHeart, 
  FaSearch, 
  FaBars, 
  FaTimes,
  FaSignOutAlt
} from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout, cart, wishlist } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <header className="bg-amazon-blue text-white shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-amazon-yellow">
            Amazon<span className="text-white">Clone</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-l text-gray-800 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-amazon-yellow text-amazon-blue px-6 py-2 rounded-r hover:bg-yellow-500"
              >
                <FaSearch />
              </button>
            </div>
          </form>

          {/* User Actions */}
          <div className="flex items-center space-x-6">
            {/* Cart */}
            <Link to="/cart" className="relative">
              <FaShoppingCart className="text-2xl" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative">
              <FaHeart className="text-2xl" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2">
                  <FaUser className="text-xl" />
                  <span className="hidden md:inline">{user.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">
                    Profile
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100">
                    Orders
                  </Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    <FaSignOutAlt className="inline mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="flex items-center space-x-2">
                <FaUser className="text-xl" />
                <span className="hidden md:inline">Sign In</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Search & Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full px-4 py-2 rounded text-gray-800"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 text-gray-600"
                >
                  <FaSearch />
                </button>
              </div>
            </form>
            
            <div className="flex flex-col space-y-2">
              {user ? (
                <>
                  <Link to="/profile" className="py-2">Profile</Link>
                  <Link to="/orders" className="py-2">Orders</Link>
                  <button onClick={logout} className="text-left py-2 text-red-400">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="py-2">Sign In</Link>
              )}
              <Link to="/cart" className="py-2">Cart ({cartItemsCount})</Link>
              <Link to="/wishlist" className="py-2">Wishlist ({wishlistCount})</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;