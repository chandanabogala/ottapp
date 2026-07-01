import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { useWatchlist } from '../context/WatchlistContext';
import { useAuth } from '../context/AuthContext';
import RatingBadge from '../components/Common/RatingBadge';
import TrailerModal from '../components/Movie/TrailerModal';
import MovieCard from '../components/Movie/MovieCard';
import { DetailSkeleton } from '../components/Common/Skeleton';
import { Play, Film, Plus, Check, Volume2, Maximize, RotateCcw, Share2, ArrowLeft } from 'lucide-react';

const Detail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const { getDetails, getSimilar, addToWatchHistory } = useContent();
  const { inWatchlist, toggleWatchlist } = useWatchlist();
  const { addToWatchHistory: saveToAuthHistory } = useAuth();

  const [movie, setMovie] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [isPlayingStream, setIsPlayingStream] = useState(false);
  
  // Custom video player state triggers
  const [playerPlay, setPlayerPlay] = useState(true);
  const [volume, setVolume] = useState(80);
  const [progress, setProgress] = useState(0);

  // Fetch movie data and similar suggestions
  useEffect(() => {
    const fetchMovieData = async () => {
      setLoading(true);
      try {
        const details = await getDetails(id);
        setMovie(details);
        
        const similarData = await getSimilar(id);
        setSimilar(similarData);
        
        // Append to watch history
        if (details) {
          saveToAuthHistory(details);
        }

        // Auto trigger player if ?play=true is in URL parameters
        if (searchParams.get('play') === 'true') {
          setIsPlayingStream(true);
        }
      } catch (e) {
        console.error("Error loading movie detail info", e);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieData();
  }, [id, searchParams]);

  // Video progress counter simulation
  useEffect(() => {
    let interval;
    if (isPlayingStream && playerPlay) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 0.5;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlayingStream, playerPlay]);

  if (loading) {
    return <DetailSkeleton />;
  }

  if (!movie) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center p-6 text-center">
        <div className="max-w-md flex flex-col gap-4">
          <p className="text-gray-400">Media item not found.</p>
          <button onClick={() => navigate('/')} className="bg-accent text-white px-4 py-2 rounded-xl">
            Return Home
          </button>
        </div>
      </div>
    );
  }

  const saved = inWatchlist(movie.id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  const closeVideoPlayer = () => {
    setIsPlayingStream(false);
    setProgress(0);
    // remove ?play=true parameter from URL smoothly
    navigate(`/detail/${movie.id}`, { replace: true });
  };

  return (
    <div className="bg-background min-h-screen pb-16 select-none">
      
      {/* 1. Backdrop Image Banner */}
      <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 cinematic-overlay"></div>
        <div className="absolute inset-0 cinematic-left-overlay"></div>
      </div>

      {/* 2. Main Content Overlay Area */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-12 md:px-16 -mt-24 sm:-mt-36 md:-mt-48 flex flex-col md:flex-row gap-8 items-start z-10">
        
        {/* Left column: Movie Poster */}
        <div className="w-40 sm:w-56 md:w-72 aspect-[2/3] rounded-2xl overflow-hidden border border-white/10 shadow-premium shrink-0 bg-darkCard self-center md:self-start">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right column: Info & actions */}
        <div className="flex-1 flex flex-col gap-4 sm:gap-5 pt-0 md:pt-16">
          {/* Metadata Bar */}
          <div className="flex flex-wrap gap-3 items-center">
            <span className="bg-white/10 text-white font-bold text-[10px] px-2.5 py-1 rounded tracking-wide uppercase">
              {movie.type === 'tv' ? 'TV Series' : 'Movie'}
            </span>
            <RatingBadge rating={movie.rating} size="sm" />
            <span className="text-xs sm:text-sm text-gray-300 font-medium">{movie.releaseYear}</span>
            <span className="text-xs sm:text-sm text-gray-300 font-medium bg-white/10 px-2 py-0.5 rounded">
              {movie.type === 'tv' ? `${movie.seasonsCount} Seasons` : movie.duration}
            </span>
            {movie.language && (
              <span className="text-xs sm:text-sm text-gray-400 capitalize">{movie.language}</span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
            {movie.title}
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal max-w-3xl">
            {movie.description}
          </p>

          {/* Credits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-white/5 py-4 text-xs sm:text-sm text-gray-400">
            {movie.director && (
              <div>
                <span className="font-semibold text-gray-300 uppercase tracking-wide text-[10px] block mb-1">Director</span>
                <span>{movie.director}</span>
              </div>
            )}
            {movie.cast && movie.cast.length > 0 && (
              <div>
                <span className="font-semibold text-gray-300 uppercase tracking-wide text-[10px] block mb-1">Starring Cast</span>
                <span className="line-clamp-1">{movie.cast.join(', ')}</span>
              </div>
            )}
            {movie.genres && movie.genres.length > 0 && (
              <div className="sm:col-span-2">
                <span className="font-semibold text-gray-300 uppercase tracking-wide text-[10px] block mb-1">Genres</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre}
                      className="bg-darkCard hover:bg-white/5 text-gray-300 px-3 py-1 rounded-full border border-white/5 transition-colors text-xs"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex flex-wrap gap-3 mt-2">
            {/* Watch Now Button */}
            <button
              onClick={() => setIsPlayingStream(true)}
              className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-6 sm:px-8 py-3.5 rounded-xl shadow-premium hover:shadow-accent-glow cursor-pointer transition-all hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              <Play size={18} className="fill-current text-white translate-x-[0.5px]" />
              Watch Now
            </button>

            {/* Watch Trailer */}
            <button
              onClick={() => setIsTrailerOpen(true)}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold px-5 py-3.5 rounded-xl border border-white/10 hover:border-white/20 cursor-pointer transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <Film size={16} />
              Watch Trailer
            </button>

            {/* Add to List */}
            <button
              onClick={() => toggleWatchlist(movie)}
              className={`flex items-center gap-2 px-5 py-3.5 rounded-xl border backdrop-blur-md cursor-pointer transition-all hover:scale-105 active:scale-95 text-sm ${
                saved 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20' 
                  : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              {saved ? <Check size={16} className="stroke-[2.5]" /> : <Plus size={16} className="stroke-[2.5]" />}
              My List
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center justify-center p-3.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white cursor-pointer transition-colors"
              aria-label="Share Link"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Similar Recommendations Row */}
      {similar && similar.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 mt-16 flex flex-col gap-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-wide border-l-4 border-accent pl-3">
            More Like This
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {similar.map((item) => (
              <MovieCard key={item.id} item={item} isHorizontal={false} />
            ))}
          </div>
        </div>
      )}

      {/* Trailer modal popup element */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        trailerUrl={movie.trailerUrl}
        title={movie.title}
      />

      {/* 4. Full Screen Cinematic Mock Video Player */}
      {isPlayingStream && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between p-6">
          {/* Backdrop Video Simulation / actual trailer video */}
          <div className="absolute inset-0 bg-black overflow-hidden z-0">
            {movie.trailerUrl ? (
              <iframe
                title="Cinematic stream player"
                src={`${movie.trailerUrl}?autoplay=1&controls=0&mute=0&loop=1`}
                className="w-full h-full object-cover scale-[1.35] border-none pointer-events-none"
                allow="autoplay"
              ></iframe>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">Playing stream...</div>
            )}
            {/* Soft dark mask over the video stream to keep overlay items legible */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none"></div>
          </div>

          {/* Player controls: Header bar */}
          <div className="relative z-10 flex items-center justify-between text-white">
            <button
              onClick={closeVideoPlayer}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors cursor-pointer bg-black/40 hover:bg-black/60 px-3.5 py-2.5 rounded-xl border border-white/5"
            >
              <ArrowLeft size={18} />
              <span>Exit Player</span>
            </button>
            <div className="text-center">
              <h4 className="font-bold text-sm text-gray-300">Streaming Now</h4>
              <p className="text-base font-extrabold text-white uppercase">{movie.title}</p>
            </div>
            <div className="w-20"></div> {/* spacer */}
          </div>

          {/* Player controls: Footer control tray */}
          <div className="relative z-10 flex flex-col gap-4 text-white max-w-5xl mx-auto w-full bg-black/75 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/5">
            {/* Scrubber Progress Bar */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-medium">
                {Math.floor((progress / 100) * 120)}m : {Math.floor(((progress / 100) * 120 * 60) % 60)}s
              </span>
              <div className="flex-1 h-1.5 bg-white/10 rounded-full cursor-pointer relative group">
                <div
                  className="h-full bg-accent rounded-full relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-accent border-2 border-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-medium">120m : 00s</span>
            </div>

            {/* Controls Bar buttons */}
            <div className="flex items-center justify-between">
              {/* Left group */}
              <div className="flex items-center gap-5">
                <button
                  onClick={() => setPlayerPlay(!playerPlay)}
                  className="text-white hover:text-accent transition-colors cursor-pointer"
                  aria-label="Play/Pause"
                >
                  {playerPlay ? (
                    <span className="font-extrabold tracking-wide text-xs bg-white/10 px-3 py-1.5 rounded-lg border border-white/5">PAUSE</span>
                  ) : (
                    <span className="font-extrabold tracking-wide text-xs bg-accent text-white px-3 py-1.5 rounded-lg">PLAY</span>
                  )}
                </button>
                <button
                  onClick={() => setProgress((prev) => Math.max(0, prev - 10))}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Rewind 10s"
                >
                  <RotateCcw size={16} />
                </button>
                {/* Volume slider */}
                <div className="flex items-center gap-2">
                  <Volume2 size={16} className="text-gray-400" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-16 accent-accent h-1 rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Right group */}
              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">1080p Ultra</span>
                <button className="text-gray-400 hover:text-white transition-colors cursor-pointer" aria-label="Fullscreen">
                  <Maximize size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
