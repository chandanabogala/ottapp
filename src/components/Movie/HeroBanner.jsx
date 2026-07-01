import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Film, Plus, Check, Info } from 'lucide-react';
import { useWatchlist } from '../../context/WatchlistContext';
import RatingBadge from '../Common/RatingBadge';
import TrailerModal from './TrailerModal';

const HeroBanner = ({ movie }) => {
  const navigate = useNavigate();
  const { inWatchlist, toggleWatchlist } = useWatchlist();
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  if (!movie) return null;

  const saved = inWatchlist(movie.id);

  const handlePlayClick = () => {
    navigate(`/detail/${movie.id}?play=true`);
  };

  const handleWatchlistClick = () => {
    toggleWatchlist(movie);
  };

  return (
    <div className="relative w-full h-[80vh] sm:h-[85vh] md:h-[95vh] overflow-hidden bg-background">
      {/* Background Image with top/bottom/left vignette gradients */}
      <div className="absolute inset-0 select-none">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover object-center animate-fade-in"
        />
        {/* Left Side overlay to darken for readability */}
        <div className="absolute inset-0 cinematic-left-overlay"></div>
        {/* Bottom fade into background */}
        <div className="absolute inset-0 cinematic-overlay"></div>
        {/* Top shadow overlay */}
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-black/85 to-transparent"></div>
      </div>

      {/* Hero Movie Content */}
      <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-12 md:px-16 pb-12 sm:pb-16 md:pb-20 max-w-4xl gap-4 sm:gap-5 z-10">
        {/* Tagline / Category indicator */}
        <div className="flex items-center gap-3">
          <span className="bg-accent text-white font-bold text-[10px] sm:text-xs px-2.5 py-1 rounded tracking-wider uppercase">
            Featured {movie.type === 'tv' ? 'Series' : 'Movie'}
          </span>
          <RatingBadge rating={movie.rating} size="sm" />
          <span className="text-xs sm:text-sm text-gray-300 font-medium">{movie.releaseYear}</span>
          <span className="text-xs sm:text-sm text-gray-300 font-medium bg-white/10 px-2 py-0.5 rounded">
            {movie.duration}
          </span>
        </div>

        {/* Cinematic Title */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight uppercase font-sans drop-shadow-md">
          {movie.title}
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-300 font-normal leading-relaxed line-clamp-3 max-w-2xl drop-shadow">
          {movie.description}
        </p>

        {/* Cast list */}
        {movie.cast && movie.cast.length > 0 && (
          <div className="hidden sm:block text-xs text-gray-400">
            <span className="font-semibold text-gray-300">Starring: </span>
            {movie.cast.join(', ')}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mt-2 sm:mt-4">
          {/* Play Button */}
          <button
            onClick={handlePlayClick}
            className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black font-bold px-6 sm:px-8 py-3 rounded-xl shadow-premium cursor-pointer transition-all hover:scale-105 btn-ripple active:scale-95 text-sm sm:text-base"
          >
            <Play size={18} className="fill-current text-black translate-x-[0.5px]" />
            Play Now
          </button>

          {/* Watch Trailer */}
          <button
            onClick={() => setIsTrailerOpen(true)}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl backdrop-blur-md border border-white/10 hover:border-white/25 cursor-pointer transition-all hover:scale-105 active:scale-95 text-sm"
          >
            <Film size={16} />
            Watch Trailer
          </button>

          {/* Watchlist toggle */}
          <button
            onClick={handleWatchlistClick}
            className={`flex items-center justify-center p-3 rounded-xl border backdrop-blur-md cursor-pointer transition-all hover:scale-105 active:scale-95 ${
              saved 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20' 
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20'
            }`}
            aria-label={saved ? "Remove from List" : "Add to List"}
          >
            {saved ? <Check size={20} className="stroke-[2.5]" /> : <Plus size={20} className="stroke-[2.5]" />}
          </button>

          {/* Info Details */}
          <button
            onClick={() => navigate(`/detail/${movie.id}`)}
            className="flex items-center gap-2 bg-transparent hover:bg-white/5 text-gray-300 hover:text-white px-4 py-3 rounded-xl cursor-pointer transition-all text-sm ml-0 sm:ml-2 border border-transparent hover:border-white/5"
          >
            <Info size={16} />
            More Info
          </button>
        </div>
      </div>

      {/* Video Trailer Modal */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        trailerUrl={movie.trailerUrl}
        title={movie.title}
      />
    </div>
  );
};

export default HeroBanner;
