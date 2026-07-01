import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';

const WatchlistContext = createContext(null);

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error('useWatchlist must be used within WatchlistProvider');
  return context;
};

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const { showToast } = useToast();
  const { user } = useAuth();

  // Load watchlist from LocalStorage when user changes
  useEffect(() => {
    const key = user ? `streamverse_watchlist_${user.email}` : 'streamverse_watchlist_guest';
    const savedList = localStorage.getItem(key);
    if (savedList) {
      try {
        setWatchlist(JSON.parse(savedList));
      } catch (e) {
        console.error("Error parsing watchlist", e);
        setWatchlist([]);
      }
    } else {
      setWatchlist([]);
    }
  }, [user]);

  const saveWatchlist = (newList) => {
    setWatchlist(newList);
    const key = user ? `streamverse_watchlist_${user.email}` : 'streamverse_watchlist_guest';
    localStorage.setItem(key, JSON.stringify(newList));
  };

  const inWatchlist = (id) => {
    return watchlist.some(item => item.id === id);
  };

  const toggleWatchlist = (item) => {
    const exists = inWatchlist(item.id);
    if (exists) {
      const newList = watchlist.filter(x => x.id !== item.id);
      saveWatchlist(newList);
      showToast(`Removed "${item.title}" from My List.`, 'info');
    } else {
      const newList = [...watchlist, item];
      saveWatchlist(newList);
      showToast(`Added "${item.title}" to My List!`, 'success');
    }
  };

  const removeFromWatchlist = (id, title) => {
    const newList = watchlist.filter(x => x.id !== id);
    saveWatchlist(newList);
    if (title) {
      showToast(`Removed "${title}" from My List.`, 'info');
    }
  };

  return (
    <WatchlistContext.Provider value={{
      watchlist,
      inWatchlist,
      toggleWatchlist,
      removeFromWatchlist
    }}>
      {children}
    </WatchlistContext.Provider>
  );
};
