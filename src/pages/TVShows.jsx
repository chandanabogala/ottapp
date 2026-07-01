import React, { useState, useMemo } from 'react';
import { useContent } from '../context/ContentContext';
import MovieCard from '../components/Movie/MovieCard';
import { GridSkeleton } from '../components/Common/Skeleton';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';

const TVShows = () => {
  const { popularTVShows, trending, loading } = useContent();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [sortBy, setSortBy] = useState('popular'); // popular, rating, year
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Gather all unique TV shows from our lists
  const allTVShows = useMemo(() => {
    const map = new Map();
    [...popularTVShows, ...trending]
      .filter(item => item.type === 'tv')
      .forEach(item => map.set(item.id, item));
    return Array.from(map.values());
  }, [popularTVShows, trending]);

  // Extract all unique genres
  const genresList = useMemo(() => {
    const set = new Set();
    allTVShows.forEach(t => t.genres?.forEach(g => set.add(g)));
    return ['All', ...Array.from(set)];
  }, [allTVShows]);

  // Extract all unique languages
  const languagesList = useMemo(() => {
    const set = new Set();
    allTVShows.forEach(t => {
      if (t.language) set.add(t.language);
    });
    return ['All', ...Array.from(set)];
  }, [allTVShows]);

  // Filter and sort computation
  const processedTVShows = useMemo(() => {
    let result = [...allTVShows];

    // Filter by search text
    if (searchQuery.trim() !== '') {
      result = result.filter(t => 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by Genre
    if (selectedGenre !== 'All') {
      result = result.filter(t => t.genres?.includes(selectedGenre));
    }

    // Filter by Language
    if (selectedLanguage !== 'All') {
      result = result.filter(t => t.language === selectedLanguage);
    }

    // Sort by rating or year
    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'year') {
      result.sort((a, b) => b.releaseYear - a.releaseYear);
    } else {
      // Default popular: sort by rating & year composite or fallback index
      result.sort((a, b) => (b.rating * b.releaseYear) - (a.rating * a.releaseYear));
    }

    return result;
  }, [allTVShows, searchQuery, selectedGenre, selectedLanguage, sortBy]);

  // Reset page when filters modify
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedGenre, selectedLanguage, sortBy]);

  // Pagination bounds
  const totalPages = Math.ceil(processedTVShows.length / itemsPerPage);
  const paginatedTVShows = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return processedTVShows.slice(start, start + itemsPerPage);
  }, [processedTVShows, currentPage]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="bg-background min-h-screen pt-24 pb-16 px-6 sm:px-12 md:px-16 select-none">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Title Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
            Browse <span className="text-accent">TV Series</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 font-medium">Stream high-caliber storylines, multi-season sagas, and series</p>
        </div>

        {/* Filter and Search Panel */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between p-4 bg-darkCard/40 border border-white/5 rounded-2xl backdrop-blur-md">
          {/* Text Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search TV show titles..."
              className="w-full bg-black/50 border border-white/5 focus:border-accent rounded-xl pl-11 pr-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none transition-colors"
            />
          </div>

          {/* Filtering Dropdowns */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Sliders Icon tag */}
            <div className="text-gray-400 flex items-center gap-1.5 text-xs font-semibold mr-1">
              <SlidersHorizontal size={14} />
              <span>Filters:</span>
            </div>

            {/* Genre filter */}
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="bg-black/50 border border-white/5 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-accent cursor-pointer transition-colors"
            >
              <option value="All">Genre: All</option>
              {genresList.filter(g => g !== 'All').map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>

            {/* Language filter */}
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-black/50 border border-white/5 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-accent cursor-pointer transition-colors"
            >
              <option value="All">Language: All</option>
              {languagesList.filter(l => l !== 'All').map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>

            {/* Sort options */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-black/50 border border-white/5 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-accent cursor-pointer transition-colors"
            >
              <option value="popular">Sort: Popular</option>
              <option value="rating">Sort: High Rating</option>
              <option value="year">Sort: Newest Year</option>
            </select>
          </div>
        </div>

        {/* TV Shows Grid List */}
        {loading ? (
          <GridSkeleton count={10} />
        ) : paginatedTVShows.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {paginatedTVShows.map((tv) => (
                <MovieCard key={tv.id} item={tv} isHorizontal={false} />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8 pt-4 border-t border-white/5">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="p-2 border border-white/5 rounded-xl text-gray-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none hover:bg-white/5 transition-all cursor-pointer"
                  aria-label="Previous Page"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="text-xs text-gray-400 font-semibold">
                  Page <span className="text-white">{currentPage}</span> of {totalPages}
                </span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-white/5 rounded-xl text-gray-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none hover:bg-white/5 transition-all cursor-pointer"
                  aria-label="Next Page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center border border-white/5 rounded-3xl bg-darkCard/20">
            <p className="text-gray-400 font-semibold mb-2">No TV shows match your filters.</p>
            <p className="text-xs text-gray-600">Try modifying your search query or dropdown selectors.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TVShows;
