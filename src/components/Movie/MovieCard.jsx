import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Plus, Check, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWatchlist } from '../../context/WatchlistContext';
import RatingBadge from '../Common/RatingBadge';

const MovieCard = ({ item, isHorizontal = true }) => {
  const navigate = useNavigate();
  const { inWatchlist, toggleWatchlist } = useWatchlist();
  const [isHovered, setIsHovered] = useState(false);
  
  const saved = inWatchlist(item.id);

  const handlePlayClick = (e) => {
    e.stopPropagation();
    navigate(`/detail/${item.id}?play=true`);
  };

  const handleWatchlistClick = (e) => {
    e.stopPropagation();
    toggleWatchlist(item);
  };

  const handleCardClick = () => {
    navigate(`/detail/${item.id}`);
  };

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      className={`relative shrink-0 select-none cursor-pointer rounded-xl overflow-hidden bg-darkCard border border-white/5 shadow-card-glow group ${
        isHorizontal 
          ? 'w-[200px] sm:w-[240px] md:w-[280px] aspect-[16/10]' 
          : 'w-[140px] sm:w-[180px] md:w-[220px] aspect-[2/3]'
      }`}
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {/* Poster Image */}
      <img
        src={isHorizontal ? item.backdrop : item.poster}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      {/* Progress bar for "Continue Watching" items */}
      {item.progress !== undefined && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
          <div 
            className="h-full bg-accent" 
            style={{ width: `${item.progress}%` }}
          ></div>
        </div>
      )}

      {/* Dark Overlay on Hover */}
      <div className={`absolute inset-0 bg-black/85 backdrop-blur-[3px] flex flex-col justify-end p-3 sm:p-4 transition-opacity duration-300 ${
        isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col gap-1.5 sm:gap-2">
          {/* Metadata Badges */}
          <div className="flex flex-wrap gap-2 items-center">
            <RatingBadge rating={item.rating} size="xs" />
            <span className="text-[10px] text-gray-400 font-medium">{item.releaseYear}</span>
            <span className="text-[10px] bg-white/10 px-1 py-0.5 rounded text-gray-300 font-medium">
              {item.duration}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-xs sm:text-sm text-white line-clamp-1 group-hover:text-accent transition-colors">
            {item.title}
          </h3>

          {/* Genre chips */}
          <div className="flex flex-wrap gap-1">
            {item.genres?.slice(0, 2).map((genre, i) => (
              <span key={i} className="text-[9px] text-gray-400">
                {genre}{i < Math.min(item.genres.length, 2) - 1 ? ' •' : ''}
              </span>
            ))}
          </div>

          {/* Controls Bar */}
          <div className="flex items-center gap-2 mt-1 sm:mt-2">
            <button
              onClick={handlePlayClick}
              className="bg-accent hover:bg-accent-hover text-white p-1.5 sm:p-2 rounded-full cursor-pointer flex items-center justify-center transition-colors shadow-premium hover:shadow-accent-glow"
              aria-label="Play"
            >
              <Play size={12} className="fill-current text-white translate-x-[0.5px]" />
            </button>
            <button
              onClick={handleWatchlistClick}
              className={`p-1.5 sm:p-2 rounded-full border cursor-pointer flex items-center justify-center transition-all ${
                saved 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20' 
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
              aria-label={saved ? "Remove from Watchlist" : "Add to Watchlist"}
            >
              {saved ? <Check size={12} className="stroke-[3]" /> : <Plus size={12} className="stroke-[3]" />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/detail/${item.id}`);
              }}
              className="bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white p-1.5 sm:p-2 rounded-full cursor-pointer flex items-center justify-center transition-colors ml-auto"
              aria-label="More Info"
            >
              <Info size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Basic Title and Year banner for small viewports when not hovered */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2 md:p-3 transition-opacity duration-300 group-hover:opacity-0">
        <h4 className="font-bold text-[11px] sm:text-xs text-white truncate">{item.title}</h4>
        <div className="flex items-center gap-2 mt-0.5 text-[9px] text-gray-400">
          <span>{item.releaseYear}</span>
          <span>•</span>
          <span>{item.type === 'tv' ? 'Series' : 'Movie'}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;
