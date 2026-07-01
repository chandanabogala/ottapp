import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/Movie/MovieCard';
import { Bookmark, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const MyList = () => {
  const navigate = useNavigate();
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div className="bg-background min-h-screen pt-24 pb-16 px-6 sm:px-12 md:px-16 select-none">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Page title info */}
        <div className="flex items-center justify-between border-b border-white/5 pb-5">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
              My <span className="text-accent">Watchlist</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 font-medium">Your curated collection of premium titles and must-watch series</p>
          </div>
          {watchlist.length > 0 && (
            <span className="text-xs bg-accent/15 border border-accent/25 text-accent px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider">
              {watchlist.length} {watchlist.length === 1 ? 'Title' : 'Titles'}
            </span>
          )}
        </div>

        {/* Watchlist contents */}
        {watchlist.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {watchlist.map((item) => (
              <motion.div
                key={item.id}
                layout
                className="relative group/watchlist-item"
              >
                <MovieCard item={item} isHorizontal={false} />
                
                {/* Overlay Direct Remove Button for better accessibility in Watchlist page */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWatchlist(item.id, item.title);
                  }}
                  className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm border border-white/10 hover:bg-accent text-white p-2 rounded-xl transition-all opacity-0 group-hover/watchlist-item:opacity-100 cursor-pointer shadow-premium z-30"
                  aria-label={`Remove ${item.title}`}
                >
                  <span className="text-[10px] font-bold px-1 uppercase">Remove</span>
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Premium Empty List illustration */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-24 text-center max-w-md mx-auto gap-6 border border-white/5 rounded-3xl bg-darkCard/25 backdrop-blur-sm p-8"
          >
            <div className="w-16 h-16 bg-white/5 border border-white/10 text-gray-500 rounded-full flex items-center justify-center relative">
              <Bookmark size={26} />
              <Sparkles className="absolute top-0 right-0 text-amber-500 animate-pulse" size={16} />
            </div>
            
            <div className="flex flex-col gap-2">
              <h3 className="text-white font-bold text-lg">Your watchlist is empty</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-normal">
                Bookmark premium blockbusters, sci-fi thrillers, and series as you explore, keeping all your must-watch shows in one place.
              </p>
            </div>

            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black text-xs font-bold px-6 py-3 rounded-xl transition-all cursor-pointer shadow-premium self-center"
            >
              Explore StreamVerse
              <ArrowRight size={14} className="stroke-[2.5]" />
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default MyList;
