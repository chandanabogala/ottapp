import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Search, Bell, User, LogOut, Shield, ChevronDown, Film } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWatchlist } from '../../context/WatchlistContext';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { watchlist } = useWatchlist();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  const [notifications, setNotifications] = useState([
    { id: 1, text: "New Arrival: 'Velocity of Sound' is now streaming!", time: "2 hours ago", read: false },
    { id: 2, text: "Watchlist Update: 'Chronicles of Time' Season 3 released.", time: "1 day ago", read: false },
    { id: 3, text: "Pro tip: Upgrade your plan to Ultra 4K from Settings.", time: "3 days ago", read: true }
  ]);

  // Handle scroll detection to solid-out the background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    setIsNotificationsOpen(false);
  }, [location.pathname]);

  const toggleNotifications = () => {
    setIsNotificationsOpen(!isNotificationsOpen);
    setIsProfileOpen(false);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
    setIsNotificationsOpen(false);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Movies', path: '/movies' },
    { name: 'TV Shows', path: '/tv-shows' },
    { name: 'My List', path: '/my-list' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#0B0B0B]/90 backdrop-blur-md shadow-premium border-b border-white/5 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group select-none">
          <Film className="text-accent group-hover:scale-110 transition-transform duration-300" size={24} />
          <span className="font-sans font-extrabold text-lg sm:text-2xl tracking-tighter text-white uppercase bg-clip-text">
            Stream<span className="text-accent drop-shadow-accent-glow">Verse</span>
          </span>
        </Link>

        {/* DESKTOP ROUTE NAVIGATION */}
        <div className="hidden md:flex items-center gap-8 ml-10 mr-auto">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => 
                `text-sm font-semibold tracking-wide transition-colors hover:text-accent relative py-1 ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name === 'My List' && watchlist.length > 0 && (
                    <span className="absolute -top-1.5 -right-4 bg-accent text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      {watchlist.length}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* RIGHT CONTROLS BUTTONS */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Search Shortcut */}
          <Link
            to="/search"
            className="text-gray-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
            aria-label="Search"
          >
            <Search size={20} />
          </Link>

          {user ? (
            <>
              {/* Notification bell */}
              <div className="relative">
                <button
                  onClick={toggleNotifications}
                  className={`text-gray-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer relative ${
                    isNotificationsOpen ? 'text-white bg-white/5' : ''
                  }`}
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full shadow-accent-glow"></span>
                  )}
                </button>

                {/* Notifications Popover */}
                <AnimatePresence>
                  {isNotificationsOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setIsNotificationsOpen(false)}></div>
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-3 w-80 bg-darkCard border border-white/10 rounded-2xl shadow-premium z-40 p-4"
                      >
                        <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                          <h4 className="font-bold text-sm text-white">Notifications</h4>
                          {unreadCount > 0 && (
                            <button
                              onClick={markAllNotificationsRead}
                              className="text-[10px] text-accent hover:underline font-semibold"
                            >
                              Mark all read
                            </button>
                          )}
                        </div>
                        <div className="flex flex-col gap-3 max-h-64 overflow-y-auto">
                          {notifications.map((n) => (
                            <div
                              key={n.id}
                              className={`p-2.5 rounded-xl border text-xs transition-colors ${
                                n.read 
                                  ? 'bg-transparent border-transparent text-gray-400' 
                                  : 'bg-accent/5 border-accent/10 text-white font-medium'
                              }`}
                            >
                              <p className="line-clamp-2 leading-relaxed">{n.text}</p>
                              <span className="text-[9px] text-gray-500 block mt-1">{n.time}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Avatar user options */}
              <div className="relative">
                <button
                  onClick={toggleProfile}
                  className="flex items-center gap-1 sm:gap-2 cursor-pointer focus:outline-none p-1 rounded-xl hover:bg-white/5"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-white/10 object-cover"
                  />
                  <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
                </button>

                {/* Avatar Menu Dropdown */}
                <AnimatePresence>
                  {isProfileOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onClick={() => setIsProfileOpen(false)}></div>
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-3 w-56 bg-darkCard border border-white/10 rounded-2xl shadow-premium z-40 overflow-hidden"
                      >
                        {/* Header details */}
                        <div className="bg-white/5 p-4 border-b border-white/5">
                          <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                          <h4 className="font-bold text-sm truncate text-white mt-0.5">{user.name}</h4>
                          <span className="inline-flex items-center gap-1 text-[10px] bg-accent/20 text-accent border border-accent/20 px-1.5 py-0.5 rounded-md mt-2 font-bold uppercase tracking-wide">
                            <Shield size={10} /> {user.subscriptionPlan}
                          </span>
                        </div>
                        {/* List entries */}
                        <div className="p-2 flex flex-col gap-1">
                          <Link
                            to="/profile"
                            className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                          >
                            <User size={16} />
                            My Profile
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-accent hover:bg-accent/10 rounded-xl transition-colors cursor-pointer text-left font-semibold"
                          >
                            <LogOut size={16} />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition-all shadow-premium hover:shadow-accent-glow cursor-pointer"
            >
              Sign In
            </Link>
          )}

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 top-[60px] bg-black/60 backdrop-blur-sm z-30 md:hidden"
            ></motion.div>
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-[60px] bottom-0 w-72 bg-darkCard border-l border-white/5 z-35 p-6 flex flex-col md:hidden"
            >
              <div className="flex flex-col gap-5 mt-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) => 
                      `text-base font-bold transition-colors hover:text-accent flex items-center justify-between ${
                        isActive ? 'text-white' : 'text-gray-400'
                      }`
                    }
                  >
                    {link.name}
                    {link.name === 'My List' && watchlist.length > 0 && (
                      <span className="bg-accent text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        {watchlist.length}
                      </span>
                    )}
                  </NavLink>
                ))}
              </div>

              {user && (
                <div className="mt-auto border-t border-white/5 pt-6 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full border border-white/10 object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-white truncate max-w-[150px]">{user.name}</h4>
                      <p className="text-[10px] text-gray-500 font-semibold uppercase">{user.subscriptionPlan}</p>
                    </div>
                  </div>
                  <Link
                    to="/profile"
                    className="flex justify-center items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-bold py-2.5 rounded-xl border border-white/5 transition-all text-sm"
                  >
                    <User size={16} />
                    My Account
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex justify-center items-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold py-2.5 rounded-xl transition-all cursor-pointer text-sm"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
