import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import MovieCard from './MovieCard';

const CategoryCarousel = ({ title, items = [], isHorizontal = true }) => {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Monitor scroll positioning to toggle helper navigation arrows
  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      // Show left arrow if scrolled away from beginning
      setShowLeftArrow(scrollLeft > 10);
      // Show right arrow if there is scroll remaining
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      // Initial check after contents render
      setTimeout(checkScroll, 100);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', checkScroll);
      }
    };
  }, [items]);

  const handleScrollClick = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const { clientWidth } = container;
      // Scroll by 75% of container width
      const scrollOffset = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
      container.scrollBy({
        left: scrollOffset,
        behavior: 'smooth'
      });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="relative flex flex-col gap-3 py-4 select-none group/carousel">
      {/* Title */}
      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white px-6 sm:px-12 md:px-16 hover:text-accent transition-colors duration-300">
        {title}
      </h2>

      {/* Slide Track Container */}
      <div className="relative px-6 sm:px-12 md:px-16">
        {/* Left Arrow Button */}
        {showLeftArrow && (
          <button
            onClick={() => handleScrollClick('left')}
            className="absolute left-6 sm:left-12 top-0 bottom-0 w-10 sm:w-12 bg-black/60 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer z-20 border-r border-white/5 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 rounded-l-xl backdrop-blur-sm"
            aria-label="Scroll Left"
          >
            <ChevronLeft size={24} className="stroke-[3] hover:scale-125 transition-transform" />
          </button>
        )}

        {/* Right Arrow Button */}
        {showRightArrow && (
          <button
            onClick={() => handleScrollClick('right')}
            className="absolute right-6 sm:right-12 top-0 bottom-0 w-10 sm:w-12 bg-black/60 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer z-20 border-l border-white/5 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 rounded-r-xl backdrop-blur-sm"
            aria-label="Scroll Right"
          >
            <ChevronRight size={24} className="stroke-[3] hover:scale-125 transition-transform" />
          </button>
        )}

        {/* Scrolling Row */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-4 sm:gap-5 overflow-x-auto overflow-y-visible no-scrollbar py-2 px-1 scroll-smooth"
        >
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
            >
              <MovieCard item={item} isHorizontal={isHorizontal} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryCarousel;
