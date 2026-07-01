import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Film, Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center px-6 text-center select-none relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 flex flex-col items-center max-w-lg gap-6 bg-darkCard/25 border border-white/5 p-8 sm:p-12 rounded-3xl backdrop-blur-md"
      >
        <div className="w-16 h-16 bg-accent/15 text-accent rounded-2xl flex items-center justify-center border border-accent/25">
          <Film size={28} />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-6xl sm:text-7xl font-extrabold text-white tracking-tighter">
            4<span className="text-accent">0</span>4
          </h1>
          <h2 className="text-lg sm:text-xl font-extrabold text-white uppercase tracking-wider">Lost in the Universe</h2>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-normal max-w-sm mt-1">
            The channel or film directory you are looking for has either expired or been relocated to a different stream sector.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-2">
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer shadow-premium hover:shadow-accent-glow"
          >
            <Home size={14} />
            Go back Home
          </button>
          
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl border border-white/10 hover:border-white/15 transition-all cursor-pointer"
          >
            <ArrowLeft size={14} />
            Previous Channel
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
