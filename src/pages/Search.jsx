import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useContent } from '../context/ContentContext';
import MovieCard from '../components/Movie/MovieCard';
import { GridSkeleton } from '../components/Common/Skeleton';
import { Search as SearchIcon, X, Sparkles, Clock, TrendingUp } from 'lucide-react';
import { mockSuggestions, mockTrendingKeywords } from '../data/mockData';

const Search = () => {
  const { searchContent } = useContent();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  // Load recent searches from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('streamverse_recents');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading recent searches", e);
      }
    }
  }, []);

  // Save query to recents list
  const saveToRecents = (searchQuery) => {
    if (!searchQuery || searchQuery.trim() === '') return;
    const cleaned = searchQuery.trim();
    setRecentSearches((prev) => {
      const filtered = prev.filter(x => x.toLowerCase() !== cleaned.toLowerCase());
      const updated = [cleaned, ...filtered].slice(0, 5); // limit to 5
      localStorage.setItem('streamverse_recents', JSON.stringify(updated));
      return updated;
    });
  };

  // Perform search call
  const performSearch = async (searchQuery) => {
    if (!searchQuery || searchQuery.trim() === '') {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const data = await searchContent(searchQuery);
      setResults(data);
    } catch (e) {
      console.error("Search API error", e);
    } finally {
      setLoading(false);
    }
  };

  // Debounced typing effect
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.trim() !== '') {
        performSearch(query);
      } else {
        setResults([]);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  const handleSuggestionClick = (keyword) => {
    setQuery(keyword);
    performSearch(keyword);
    saveToRecents(keyword);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== '') {
      performSearch(query);
      saveToRecents(query);
    }
  };

  const handleClearSearch = () => {
    setQuery('');
    setResults([]);
  };

  const handleClearRecents = () => {
    setRecentSearches([]);
    localStorage.removeItem('streamverse_recents');
  };

  return (
    <div className="bg-background min-h-screen pt-24 pb-16 px-6 sm:px-12 md:px-16 select-none">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Search form banner */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-2xl mx-auto">
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies, TV shows, actors, or genres..."
            className="w-full bg-darkCard/50 border border-white/15 focus:border-accent hover:border-white/20 rounded-2xl pl-14 pr-12 py-4 text-sm sm:text-base text-white focus:outline-none transition-colors shadow-premium focus:shadow-accent-glow"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-full cursor-pointer transition-colors"
              aria-label="Clear Search"
            >
              <X size={18} />
            </button>
          )}
        </form>

        {/* Empty state: show suggestions, recents, trending */}
        {!query && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mx-auto mt-6">
            
            {/* 1. Recent Searches */}
            <div className="flex flex-col gap-4 p-5 bg-darkCard/20 border border-white/5 rounded-2xl backdrop-blur-sm">
              <h3 className="text-white font-bold text-sm uppercase tracking-wide flex items-center gap-2">
                <Clock size={16} className="text-gray-400" />
                Recent Searches
              </h3>
              {recentSearches.length > 0 ? (
                <div className="flex flex-col gap-2 text-xs">
                  {recentSearches.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(r)}
                      className="text-left text-gray-400 hover:text-white py-1.5 border-b border-white/5 transition-colors truncate cursor-pointer"
                    >
                      {r}
                    </button>
                  ))}
                  <button
                    onClick={handleClearRecents}
                    className="text-[10px] text-accent font-semibold hover:underline text-left mt-2"
                  >
                    Clear history
                  </button>
                </div>
              ) : (
                <p className="text-xs text-gray-600 italic">No search history.</p>
              )}
            </div>

            {/* 2. Popular Suggestions */}
            <div className="flex flex-col gap-4 p-5 bg-darkCard/20 border border-white/5 rounded-2xl backdrop-blur-sm">
              <h3 className="text-white font-bold text-sm uppercase tracking-wide flex items-center gap-2">
                <Sparkles size={16} className="text-amber-400" />
                Recommended
              </h3>
              <div className="flex flex-col gap-2 text-xs">
                {mockSuggestions.slice(0, 5).map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(s)}
                    className="text-left text-gray-400 hover:text-white py-1.5 border-b border-white/5 transition-colors truncate cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Trending Keywords */}
            <div className="flex flex-col gap-4 p-5 bg-darkCard/20 border border-white/5 rounded-2xl backdrop-blur-sm">
              <h3 className="text-white font-bold text-sm uppercase tracking-wide flex items-center gap-2">
                <TrendingUp size={16} className="text-accent" />
                Trending Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {mockTrendingKeywords.map((k, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(k)}
                    className="bg-white/5 hover:bg-white/10 hover:border-white/15 text-gray-300 text-xs px-3 py-1.5 rounded-xl border border-white/5 transition-colors cursor-pointer"
                  >
                    #{k}
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Results grid */}
        {query && (
          <div className="flex flex-col gap-6">
            <h2 className="text-lg font-bold text-white uppercase tracking-wide border-l-4 border-accent pl-3">
              Search Results
            </h2>
            
            {loading ? (
              <GridSkeleton count={8} />
            ) : results.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {results.map((item) => (
                  <MovieCard key={item.id} item={item} isHorizontal={false} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center border border-white/5 rounded-3xl bg-darkCard/20">
                <p className="text-gray-400 font-semibold mb-2">No matching results found for "{query}".</p>
                <p className="text-xs text-gray-600 font-medium">Verify your typing or browse genres instead.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Search;
