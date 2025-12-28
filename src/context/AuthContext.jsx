import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user');
    const storedCart = localStorage.getItem('cart');
    const storedWishlist = localStorage.getItem('wishlist');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
    
    if (storedWishlist) {
      setWishlist(JSON.parse(storedWishlist));
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock API call - replace with actual API
      const mockUser = {
        id: '1',
        name: 'John Doe',
        email: email,
        role: 'customer',
        avatar: 'https://i.pravatar.cc/150?img=1'
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      toast.success('Login successful!');
      return { success: true, user: mockUser };
    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      // Mock registration
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        role: 'customer',
        avatar: 'https://i.pravatar.cc/150'
      };
      
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      toast.success('Registration successful!');
      return { success: true, user: newUser };
    } catch (error) {
      toast.error('Registration failed.');
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.info('Logged out successfully');
  };

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const updateWishlist = (newWishlist) => {
    setWishlist(newWishlist);
    localStorage.setItem('wishlist', JSON.stringify(newWishlist));
  };

  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity }];
    }
    
    updateCart(newCart);
    toast.success('Added to cart!');
  };

  const removeFromCart = (productId) => {
    const newCart = cart.filter(item => item.id !== productId);
    updateCart(newCart);
    toast.info('Removed from cart');
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    
    const newCart = cart.map(item =>
      item.id === productId ? { ...item, quantity } : item
    );
    updateCart(newCart);
  };

  const addToWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {
      toast.info('Already in wishlist');
      return;
    }
    
    const newWishlist = [...wishlist, product];
    updateWishlist(newWishlist);
    toast.success('Added to wishlist!');
  };

  const removeFromWishlist = (productId) => {
    const newWishlist = wishlist.filter(item => item.id !== productId);
    updateWishlist(newWishlist);
    toast.info('Removed from wishlist');
  };

  const value = {
    user,
    loading,
    cart,
    wishlist,
    login,
    register,
    logout,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    addToWishlist,
    removeFromWishlist,
    updateCart,
    updateWishlist
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};