import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const RatingStars = ({ rating, reviewCount, size = 'text-lg' }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  // Full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} className={`${size} text-yellow-400`} />);
  }

  // Half star
  if (hasHalfStar) {
    stars.push(<FaStarHalfAlt key="half" className={`${size} text-yellow-400`} />);
  }

  // Empty stars
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} className={`${size} text-yellow-400`} />);
  }

  return (
    <div className="flex items-center">
      <div className="flex">
        {stars}
      </div>
      {reviewCount !== undefined && (
        <span className="ml-2 text-gray-600 text-sm">
          ({reviewCount} reviews)
        </span>
      )}
    </div>
  );
};

export default RatingStars;