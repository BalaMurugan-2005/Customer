import React, { useState } from 'react';
import { FaFilter, FaTimes } from 'react-icons/fa';

const ProductFilters = ({ onFilterChange, categories = [] }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    sortBy: 'featured'
  });

  const priceRanges = [
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25 - $50', min: 25, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: 'Over $100', min: 100, max: 10000 }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceRange = (min, max) => {
    const newFilters = { ...filters, minPrice: min, maxPrice: max };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      category: '',
      minPrice: '',
      maxPrice: '',
      rating: '',
      sortBy: 'featured'
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <div className="relative">
      {/* Mobile Filter Button */}
      <button
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="md:hidden flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        {isFilterOpen ? <FaTimes /> : <FaFilter />}
        <span>Filters</span>
      </button>

      {/* Filter Panel */}
      <div className={`
        ${isFilterOpen ? 'block' : 'hidden'} 
        md:block bg-white p-6 rounded-lg shadow-md
      `}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold">Filters</h3>
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Clear All
          </button>
        </div>

        {/* Sort By */}
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Sort By</h4>
          <select
            name="sortBy"
            value={filters.sortBy}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="featured">Featured</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold mb-2">Categories</h4>
            <div className="space-y-2">
              <button
                onClick={() => handleChange({ target: { name: 'category', value: '' } })}
                className={`block w-full text-left p-2 rounded ${!filters.category ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
              >
                All Categories
              </button>
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => handleChange({ target: { name: 'category', value: category.id } })}
                  className={`block w-full text-left p-2 rounded ${filters.category === category.id ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price Range */}
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Price Range</h4>
          <div className="space-y-2">
            {priceRanges.map((range, index) => (
              <button
                key={index}
                onClick={() => handlePriceRange(range.min, range.max)}
                className={`block w-full text-left p-2 rounded ${filters.minPrice == range.min ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Customer Rating</h4>
          <div className="space-y-2">
            {[4, 3, 2, 1].map(rating => (
              <button
                key={rating}
                onClick={() => handleChange({ target: { name: 'rating', value: rating } })}
                className={`flex items-center space-x-2 p-2 rounded w-full text-left ${filters.rating == rating ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
              >
                <span className="text-yellow-400">★</span>
                <span>{rating}+ Stars</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Price Range */}
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Custom Price</h4>
          <div className="flex space-x-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) => handleChange({ target: { name: 'minPrice', value: e.target.value } })}
              className="w-1/2 p-2 border rounded"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) => handleChange({ target: { name: 'maxPrice', value: e.target.value } })}
              className="w-1/2 p-2 border rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;