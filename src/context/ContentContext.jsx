import React, { createContext, useContext, useState, useEffect } from 'react';
import { tmdbService } from '../services/tmdb';
import { mockContinueWatching } from '../data/mockData';

const ContentContext = createContext(null);

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within ContentProvider');
  return context;
};

export const ContentProvider = ({ children }) => {
  const [trending, setTrending] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularTVShows, setPopularTVShows] = useState([]);
  const [topRated, setTopRated] = useState([]);
  
  // Genres list
  const [actionList, setActionList] = useState([]);
  const [comedyList, setComedyList] = useState([]);
  const [horrorList, setHorrorList] = useState([]);
  const [romanceList, setRomanceList] = useState([]);
  const [sciFiList, setSciFiList] = useState([]);
  
  // Continue watching
  const [continueWatching, setContinueWatching] = useState([]);
  
  // State indicators
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        trendData,
        popMovies,
        popTV,
        topData,
        actionData,
        comedyData,
        horrorData,
        romanceData,
        sciFiData
      ] = await Promise.all([
        tmdbService.getTrending(),
        tmdbService.getPopularMovies(),
        tmdbService.getPopularTVShows(),
        tmdbService.getTopRated(),
        tmdbService.getByGenre('Action', 'movie'),
        tmdbService.getByGenre('Comedy', 'movie'),
        tmdbService.getByGenre('Horror', 'movie'),
        tmdbService.getByGenre('Romance', 'movie'),
        tmdbService.getByGenre('Sci-Fi', 'movie')
      ]);

      setTrending(trendData);
      setPopularMovies(popMovies);
      setPopularTVShows(popTV);
      setTopRated(topData);
      setActionList(actionData);
      setComedyList(comedyData);
      setHorrorList(horrorData);
      setRomanceList(romanceData);
      setSciFiList(sciFiData);

      // Construct continue watching list from the loaded movie lists
      const allItems = [...trendData, ...popMovies, ...popTV, ...topData, ...actionData];
      const continueList = mockContinueWatching.map(cw => {
        // find full metadata
        const fullItem = allItems.find(x => x.id === cw.itemId) || 
                         // fallback to direct mock database query
                         tmdbService.getMockList(x => x.id === cw.itemId)[0];
        
        if (fullItem) {
          return {
            ...fullItem,
            progress: cw.progress,
            timeLeft: cw.timeLeft
          };
        }
        return null;
      }).filter(Boolean);
      
      setContinueWatching(continueList);
    } catch (e) {
      console.error("Failed to load contents", e);
      setError("Failed to fetch streaming details. Please check connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const getDetails = async (id) => {
    return await tmdbService.getDetails(id);
  };

  const getSimilar = async (id) => {
    return await tmdbService.getSimilar(id);
  };

  const searchContent = async (query) => {
    return await tmdbService.search(query);
  };

  const updateContinueProgress = (itemId, progress, timeLeft) => {
    setContinueWatching(prev => {
      const idx = prev.findIndex(x => x.id === itemId);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], progress, timeLeft };
        return copy;
      }
      return prev;
    });
  };

  return (
    <ContentContext.Provider value={{
      trending,
      popularMovies,
      popularTVShows,
      topRated,
      actionList,
      comedyList,
      horrorList,
      romanceList,
      sciFiList,
      continueWatching,
      loading,
      error,
      refresh: loadData,
      getDetails,
      getSimilar,
      searchContent,
      updateContinueProgress
    }}>
      {children}
    </ContentContext.Provider>
  );
};
