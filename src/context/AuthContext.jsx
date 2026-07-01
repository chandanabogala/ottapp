import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const DEFAULT_AVATARS = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80", // Avatar 1
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80", // Avatar 2
  "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80", // Avatar 3
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80", // Avatar 4
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const savedUser = localStorage.getItem('streamverse_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Error loading cached user session", e);
      }
    }
    setLoading(false);
  }, []);

  const saveUserSession = (userData) => {
    setUser(userData);
    localStorage.setItem('streamverse_user', JSON.stringify(userData));
  };

  const login = async (email, password) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const mockUser = {
      name: email.split('@')[0].toUpperCase(),
      email: email,
      avatar: DEFAULT_AVATARS[0],
      subscriptionPlan: 'Premium',
      favoriteGenres: ["Sci-Fi", "Action"],
      watchHistory: [
        { id: "m-1", watchedAt: new Date(Date.now() - 3600000).toISOString(), title: "Interstellar Journey", poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=150&q=80" },
        { id: "t-1", watchedAt: new Date(Date.now() - 86400000).toISOString(), title: "Chronicles of Time", poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=150&q=80" }
      ],
      settings: {
        autoplayNext: true,
        autoplayTrailers: true,
        emailNotifications: false,
      }
    };
    
    saveUserSession(mockUser);
    showToast(`Welcome back, ${mockUser.name}!`, 'success');
    setLoading(false);
    return true;
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const googleUser = {
      name: "Alex Mercer",
      email: "alex.mercer@gmail.com",
      avatar: DEFAULT_AVATARS[1],
      subscriptionPlan: 'Standard',
      favoriteGenres: ["Comedy", "Thriller"],
      watchHistory: [],
      settings: {
        autoplayNext: true,
        autoplayTrailers: true,
        emailNotifications: true,
      }
    };
    
    saveUserSession(googleUser);
    showToast(`Signed in with Google as Alex!`, 'success');
    setLoading(false);
    return true;
  };

  const signup = async (name, email, password) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const newUser = {
      name: name,
      email: email,
      avatar: DEFAULT_AVATARS[Math.floor(Math.random() * DEFAULT_AVATARS.length)],
      subscriptionPlan: 'Free Trial',
      favoriteGenres: [],
      watchHistory: [],
      settings: {
        autoplayNext: true,
        autoplayTrailers: false,
        emailNotifications: true,
      }
    };
    
    saveUserSession(newUser);
    showToast(`Account created successfully! Welcome, ${name}.`, 'success');
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('streamverse_user');
    showToast("Signed out successfully.", "info");
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    saveUserSession(updatedUser);
    showToast("Profile updated successfully!", "success");
  };

  const updateSubscription = (plan) => {
    if (!user) return;
    const updatedUser = { ...user, subscriptionPlan: plan };
    saveUserSession(updatedUser);
    showToast(`Subscription plan updated to ${plan}!`, "success");
  };

  const addToWatchHistory = (item) => {
    if (!user) return;
    
    // Filter duplicates
    const historyClean = (user.watchHistory || []).filter(h => h.id !== item.id);
    const newEntry = {
      id: item.id,
      title: item.title,
      poster: item.poster,
      watchedAt: new Date().toISOString()
    };
    
    const updatedHistory = [newEntry, ...historyClean].slice(0, 15); // limit to 15 items
    const updatedUser = { ...user, watchHistory: updatedHistory };
    saveUserSession(updatedUser);
  };

  const clearHistory = () => {
    if (!user) return;
    const updatedUser = { ...user, watchHistory: [] };
    saveUserSession(updatedUser);
    showToast("Watch history cleared.", "info");
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      signup,
      logout,
      loginWithGoogle,
      updateProfile,
      updateSubscription,
      addToWatchHistory,
      clearHistory,
      avatars: DEFAULT_AVATARS
    }}>
      {children}
    </AuthContext.Provider>
  );
};
