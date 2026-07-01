import React from 'react';
import { Star } from 'lucide-react';

const RatingBadge = ({ rating, size = 'sm', className = '' }) => {
  const getColors = (val) => {
    if (val >= 8.5) return 'bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]';
    if (val >= 7.0) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  };

  const textSizes = {
    xs: 'text-[10px] px-1.5 py-0.5 gap-0.5',
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-2.5 py-1 gap-1',
    lg: 'text-base px-3 py-1 gap-1.5 font-bold',
  };

  const starSizes = {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
  };

  return (
    <span className={`inline-flex items-center font-semibold rounded-md border backdrop-blur-sm tracking-wide ${getColors(rating)} ${textSizes[size]} ${className}`}>
      <Star size={starSizes[size]} className="fill-current text-current" />
      {rating > 0 ? rating.toFixed(1) : 'N/A'}
    </span>
  );
};

export default RatingBadge;
