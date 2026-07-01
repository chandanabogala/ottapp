import axios from 'axios';
import { mockMoviesAndShows } from '../data/mockData';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const tmdbClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// Normalizes TMDB response to our UI structure
const normalizeItem = (item, type = 'movie') => {
  const itemType = item.media_type || type || (item.first_air_date ? 'tv' : 'movie');
  const releaseDate = item.release_date || item.first_air_date || '';
  const releaseYear = releaseDate ? new Date(releaseDate).getFullYear() : 2024;
  
  return {
    id: `${itemType === 'tv' ? 't' : 'm'}-${item.id}`,
    tmdbId: item.id,
    title: item.title || item.name || item.original_title || item.original_name || 'Untitled',
    type: itemType,
    backdrop: item.backdrop_path 
      ? `${IMAGE_BASE_URL}/original${item.backdrop_path}` 
      : 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1600&q=80',
    poster: item.poster_path 
      ? `${IMAGE_BASE_URL}/w500${item.poster_path}` 
      : 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    rating: parseFloat((item.vote_average || 0).toFixed(1)),
    duration: item.runtime 
      ? `${Math.floor(item.runtime / 60)}h ${item.runtime % 60}m` 
      : item.episode_run_time && item.episode_run_time.length > 0 
        ? `${item.episode_run_time[0]}m`
        : itemType === 'tv' ? '1 Season' : '2h 10m',
    releaseYear,
    genres: item.genre_ids ? getGenreNames(item.genre_ids) : (item.genres ? item.genres.map(g => g.name) : []),
    description: item.overview || 'No description available.',
    cast: item.credits?.cast?.slice(0, 5).map(c => c.name) || [],
    director: item.credits?.crew?.find(c => c.job === 'Director')?.name || 'Unknown Director',
    trailerUrl: item.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube')
      ? `https://www.youtube.com/embed/${item.videos.results.find(v => v.type === 'Trailer').key}`
      : 'https://www.youtube.com/embed/dQw4w9WgXcQ', // default placeholder trailer
    seasonsCount: item.number_of_seasons || 1,
    episodesCount: item.number_of_episodes || 10,
    language: item.original_language === 'en' ? 'English' : item.original_language || 'English',
  };
};

// Genre mapping for TMDB IDs
const genreMapping = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime',
  99: 'Documentary', 18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History',
  27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi',
  10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western',
  10759: 'Action & Adventure', 10762: 'Kids', 10763: 'News', 10764: 'Reality',
  10765: 'Sci-Fi & Fantasy', 10766: 'Soap', 10767: 'Talk', 10768: 'War & Politics'
};

const getGenreNames = (ids) => ids.map(id => genreMapping[id]).filter(Boolean);

const isApiKeyValid = () => {
  return typeof TMDB_API_KEY === 'string' && TMDB_API_KEY.trim().length > 0;
};

export const tmdbService = {
  // Helper to fallback to Mock Data
  getMockList(filterFn) {
    if (filterFn) return mockMoviesAndShows.filter(filterFn);
    return mockMoviesAndShows;
  },

  async getTrending() {
    if (!isApiKeyValid()) {
      return this.getMockList(item => item.isTrending);
    }
    try {
      const response = await tmdbClient.get('/trending/all/day');
      return response.data.results.map(item => normalizeItem(item));
    } catch (e) {
      console.warn("TMDB error, loading mock trending...", e);
      return this.getMockList(item => item.isTrending);
    }
  },

  async getPopularMovies() {
    if (!isApiKeyValid()) {
      return this.getMockList(item => item.type === 'movie' && item.isPopular);
    }
    try {
      const response = await tmdbClient.get('/movie/popular');
      return response.data.results.map(item => normalizeItem(item, 'movie'));
    } catch (e) {
      console.warn("TMDB error, loading mock popular movies...", e);
      return this.getMockList(item => item.type === 'movie' && item.isPopular);
    }
  },

  async getPopularTVShows() {
    if (!isApiKeyValid()) {
      return this.getMockList(item => item.type === 'tv' && item.isPopular);
    }
    try {
      const response = await tmdbClient.get('/tv/popular');
      return response.data.results.map(item => normalizeItem(item, 'tv'));
    } catch (e) {
      console.warn("TMDB error, loading mock popular TV...", e);
      return this.getMockList(item => item.type === 'tv' && item.isPopular);
    }
  },

  async getTopRated() {
    if (!isApiKeyValid()) {
      return this.getMockList(item => item.isTopRated);
    }
    try {
      const response = await tmdbClient.get('/movie/top_rated');
      return response.data.results.map(item => normalizeItem(item, 'movie'));
    } catch (e) {
      console.warn("TMDB error, loading mock top rated...", e);
      return this.getMockList(item => item.isTopRated);
    }
  },

  async getByGenre(genreName, type = 'movie') {
    if (!isApiKeyValid()) {
      return this.getMockList(item => item.type === type && item.genres.includes(genreName));
    }
    try {
      // Find genre ID
      const genreId = Object.keys(genreMapping).find(key => genreMapping[key].toLowerCase() === genreName.toLowerCase());
      if (!genreId) return [];
      const response = await tmdbClient.get(`/discover/${type}`, {
        params: { with_genres: genreId }
      });
      return response.data.results.map(item => normalizeItem(item, type));
    } catch (e) {
      console.warn(`TMDB error, loading mock genre: ${genreName}...`, e);
      return this.getMockList(item => item.type === type && item.genres.includes(genreName));
    }
  },

  async getDetails(id) {
    // If it's a mock ID (e.g. starts with m- or t- and is length 3)
    const isMockId = id.toString().startsWith('m-') || id.toString().startsWith('t-');
    if (!isApiKeyValid() || isMockId) {
      const found = mockMoviesAndShows.find(item => item.id === id);
      if (found) return found;
      // if not found, strip prefix and try TMDB
    }

    const type = id.toString().startsWith('t-') ? 'tv' : 'movie';
    const numericId = id.toString().replace(/^[mt]-/, '');

    try {
      const response = await tmdbClient.get(`/${type}/${numericId}`, {
        params: { append_to_response: 'videos,credits' }
      });
      return normalizeItem(response.data, type);
    } catch (e) {
      console.warn(`TMDB error fetching details for ${id}, checking mock...`, e);
      return mockMoviesAndShows.find(item => item.id === id) || mockMoviesAndShows[0];
    }
  },

  async getSimilar(id) {
    const isMockId = id.toString().startsWith('m-') || id.toString().startsWith('t-');
    if (!isApiKeyValid() || isMockId) {
      const item = mockMoviesAndShows.find(x => x.id === id);
      if (!item) return mockMoviesAndShows.slice(0, 6);
      return mockMoviesAndShows
        .filter(x => x.id !== id && x.genres.some(g => item.genres.includes(g)))
        .slice(0, 6);
    }

    const type = id.toString().startsWith('t-') ? 'tv' : 'movie';
    const numericId = id.toString().replace(/^[mt]-/, '');

    try {
      const response = await tmdbClient.get(`/${type}/${numericId}/similar`);
      return response.data.results.slice(0, 6).map(item => normalizeItem(item, type));
    } catch (e) {
      console.warn(`TMDB error, loading mock similar for ${id}...`, e);
      const item = mockMoviesAndShows.find(x => x.id === id);
      if (!item) return mockMoviesAndShows.slice(0, 6);
      return mockMoviesAndShows
        .filter(x => x.id !== id && x.genres.some(g => item.genres.includes(g)))
        .slice(0, 6);
    }
  },

  async search(query) {
    if (!query || query.trim() === '') return [];
    if (!isApiKeyValid()) {
      return mockMoviesAndShows.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.genres.some(g => g.toLowerCase().includes(query.toLowerCase())) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    try {
      const response = await tmdbClient.get('/search/multi', {
        params: { query }
      });
      return response.data.results
        .filter(item => item.media_type === 'movie' || item.media_type === 'tv')
        .map(item => normalizeItem(item));
    } catch (e) {
      console.warn(`TMDB search error for query "${query}", using mock...`, e);
      return mockMoviesAndShows.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.genres.some(g => g.toLowerCase().includes(query.toLowerCase()))
      );
    }
  }
};
