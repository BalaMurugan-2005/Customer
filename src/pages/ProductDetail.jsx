import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import RatingStars from '../components/product/RatingStars';
import { FaHeart, FaShareAlt, FaTruck, FaShieldAlt, FaStar, FaShoppingCart, FaMinus, FaPlus } from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, user } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Mock API call
    const fetchProduct = async () => {
      setLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockProduct = {
        id: parseInt(id),
        name: 'Wireless Bluetooth Headphones with Noise Cancellation',
        price: 129.99,
        originalPrice: 199.99,
        discount: 35,
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&h=600&fit=crop'
        ],
        rating: 4.5,
        reviewCount: 2345,
        freeShipping: true,
        inStock: true,
        brand: 'AudioTech',
        category: 'Electronics',
        description: 'Experience premium sound quality with these wireless Bluetooth headphones. Features active noise cancellation, 30-hour battery life, and comfortable over-ear design.',
        features: [
          'Active Noise Cancellation',
          '30-hour battery life',
          'Quick charge (15 min = 3 hours)',
          'Bluetooth 5.0',
          'Voice assistant compatible',
          'Foldable design'
        ],
        specifications: {
          'Brand': 'AudioTech',
          'Model': 'WH-1000XM4',
          'Color': 'Black',
          'Connectivity': 'Bluetooth 5.0',
          'Battery Life': '30 hours',
          'Charging Time': '3 hours',
          'Weight': '254g'
        }
      };

      const mockReviews = [
        {
          id: 1,
          user: 'John D.',
          rating: 5,
          date: '2024-01-15',
          title: 'Excellent sound quality!',
          comment: 'These headphones exceeded my expectations. The noise cancellation is amazing for travel.',
          helpful: 45
        },
        {
          id: 2,
          user: 'Sarah M.',
          rating: 4,
          date: '2024-01-10',
          title: 'Great value for money',
          comment: 'Very comfortable and great battery life. Would recommend!',
          helpful: 28
        }
      ];

      setProduct(mockProduct);
      setReviews(mockReviews);
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const handleAddToWishlist = () => {
    if (!user) {
      alert('Please login to add to wishlist');
      return;
    }
    addToWishlist(product);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <button
          onClick={() => navigate('/products')}
          className="text-blue-600 hover:text-blue-800"
        >
          Browse products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="mb-4">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          
          <div className="flex space-x-2 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden ${
                  selectedImage === index ? 'border-blue-500' : 'border-gray-300'
                }`}
              >
                <img
                  src={image}
                  alt={`Product view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            
            <div className="flex items-center mb-4">
              <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
              <span className="ml-4 text-blue-600 cursor-pointer hover:underline">
                {product.reviewCount} reviews
              </span>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-semibold">
                      Save {product.discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-gray-600 mt-2">Inclusive of all taxes</p>
            </div>
          </div>

          {/* Key Features */}
          <div className="mb-8">
            <h3 className="font-semibold mb-3">Key Features:</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <FaStar className="text-yellow-400 mr-2 text-sm" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity Selector */}
          <div className="mb-8">
            <h3 className="font-semibold mb-3">Quantity:</h3>
            <div className="flex items-center space-x-4">
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  <FaMinus />
                </button>
                <span className="px-6 py-2 border-x">{quantity}</span>
                <button
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  <FaPlus />
                </button>
              </div>
              <span className="text-gray-600">
                Only {Math.floor(Math.random() * 50) + 10} items left
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-lg flex items-center justify-center"
            >
              <FaShoppingCart className="mr-2" />
              Add to Cart
            </button>
            
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg"
            >
              Buy Now
            </button>
            
            <button
              onClick={handleAddToWishlist}
              className="flex-1 border border-gray-300 hover:bg-gray-50 py-3 px-6 rounded-lg flex items-center justify-center"
            >
              <FaHeart className="mr-2" />
              Wishlist
            </button>
          </div>

          {/* Product Details */}
          <div className="border-t pt-8">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-4 py-2 font-semibold ${activeTab === 'description' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('specifications')}
                className={`px-4 py-2 font-semibold ${activeTab === 'specifications' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-4 py-2 font-semibold ${activeTab === 'reviews' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
              >
                Reviews ({product.reviewCount})
              </button>
            </div>

            <div className="py-6">
              {activeTab === 'description' && (
                <div>
                  <p className="text-gray-700 mb-4">{product.description}</p>
                  <div className="space-y-4">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <FaStar className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="space-y-3">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex">
                      <span className="w-48 font-medium text-gray-700">{key}:</span>
                      <span className="text-gray-600">{value}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Customer Reviews</h4>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold">{product.rating}</div>
                        <RatingStars rating={product.rating} size="text-sm" />
                        <div className="text-sm text-gray-600 mt-1">
                          {product.reviewCount} reviews
                        </div>
                      </div>
                    </div>
                  </div>

                  {reviews.map(review => (
                    <div key={review.id} className="border-b py-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold">{review.user}</div>
                          <RatingStars rating={review.rating} size="text-sm" />
                        </div>
                        <div className="text-sm text-gray-600">{review.date}</div>
                      </div>
                      <h5 className="font-semibold mb-2">{review.title}</h5>
                      <p className="text-gray-700 mb-2">{review.comment}</p>
                      <div className="text-sm text-gray-600">
                        {review.helpful} people found this helpful
                      </div>
                    </div>
                  ))}

                  <button className="mt-4 text-blue-600 hover:text-blue-800">
                    View all {product.reviewCount} reviews →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;