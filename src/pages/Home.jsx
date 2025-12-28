import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { FaTruck, FaShieldAlt, FaTags, FaStar } from 'react-icons/fa';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with API call
    const mockProducts = [
      {
        id: 1,
        name: 'Wireless Bluetooth Headphones',
        price: 79.99,
        originalPrice: 129.99,
        discount: 38,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
        rating: 4.5,
        reviewCount: 2345,
        freeShipping: true,
        inStock: true
      },
      {
        id: 2,
        name: 'Smart Watch Series 5',
        price: 299.99,
        originalPrice: 399.99,
        discount: 25,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
        rating: 4.8,
        reviewCount: 1892,
        freeShipping: true,
        inStock: true
      },
      {
        id: 3,
        name: 'Laptop Backpack',
        price: 39.99,
        originalPrice: 59.99,
        discount: 33,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w-400&h=300&fit=crop',
        rating: 4.3,
        reviewCount: 876,
        freeShipping: true,
        inStock: true
      },
      {
        id: 4,
        name: 'Coffee Maker',
        price: 89.99,
        originalPrice: 119.99,
        discount: 25,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
        rating: 4.6,
        reviewCount: 1342,
        freeShipping: true,
        inStock: true
      }
    ];

    const mockCategories = [
      { id: 1, name: 'Electronics', count: 245, image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop' },
      { id: 2, name: 'Fashion', count: 189, image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop' },
      { id: 3, name: 'Home & Kitchen', count: 312, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop' },
      { id: 4, name: 'Books', count: 156, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=200&fit=crop' }
    ];

    setFeaturedProducts(mockProducts);
    setCategories(mockCategories);
    setLoading(false);
  }, []);

  const features = [
    {
      icon: <FaTruck className="text-3xl" />,
      title: 'Free Shipping',
      description: 'On orders over $50'
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: 'Secure Payment',
      description: '100% secure & encrypted'
    },
    {
      icon: <FaTags className="text-3xl" />,
      title: 'Best Price',
      description: 'Price match guarantee'
    },
    {
      icon: <FaStar className="text-3xl" />,
      title: '24/7 Support',
      description: 'Dedicated customer service'
    }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative z-10 px-8 py-16 text-white text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to AmazonClone
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Discover amazing products at incredible prices
          </p>
          <Link
            to="/products"
            className="inline-block bg-yellow-400 text-black font-bold px-8 py-3 rounded-full hover:bg-yellow-500 transition duration-300"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Shop by Category</h2>
          <Link
            to="/categories"
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(category => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="group relative overflow-hidden rounded-xl"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-all duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-xl font-bold">{category.name}</h3>
                  <p className="text-sm opacity-90">{category.count} products</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link
            to="/products"
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            View All Products →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-8 text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            Limited Time Offer!
          </h2>
          <p className="text-xl mb-6">
            Get up to 50% off on selected items. Offer ends soon!
          </p>
          <Link
            to="/products?discount=true"
            className="inline-block bg-white text-green-700 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition duration-300"
          >
            Shop Deals
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;