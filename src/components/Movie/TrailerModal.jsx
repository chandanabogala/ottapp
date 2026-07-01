import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TrailerModal = ({ isOpen, onClose, trailerUrl, title }) => {
  // Prevent background scrolling when trailer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle overlay click to close
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-premium shadow-accent-glow"
          >
            {/* Header info bar */}
            <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between z-10">
              <h3 className="font-bold text-sm sm:text-base md:text-lg text-white truncate max-w-[80%] pr-4">
                Trailer: {title}
              </h3>
              <button
                onClick={onClose}
                className="bg-black/40 hover:bg-accent hover:text-white text-gray-300 p-2 rounded-full cursor-pointer transition-colors border border-white/10"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Iframe video container */}
            <div className="w-full h-full pt-12 bg-black">
              {trailerUrl ? (
                <iframe
                  title={`${title} Trailer`}
                  src={`${trailerUrl}?autoplay=1&mute=0`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 gap-2">
                  <p>Trailer not available</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TrailerModal;
