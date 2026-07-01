import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Shield, Sparkles, Check, Trash2, Heart, Award, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

const ALL_GENRES = ["Sci-Fi", "Action", "Comedy", "Horror", "Romance", "Adventure", "Thriller", "Drama", "Mystery"];

const Profile = () => {
  const { user, updateProfile, updateSubscription, clearHistory, avatars } = useAuth();
  const { showToast } = useToast();

  const [username, setUsername] = useState(user?.name || '');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || avatars[0]);
  const [favoriteGenres, setFavoriteGenres] = useState(user?.favoriteGenres || []);
  const [settings, setSettings] = useState(user?.settings || {
    autoplayNext: true,
    autoplayTrailers: true,
    emailNotifications: false
  });

  const subscriptionPlans = [
    { name: 'Basic', price: '$8.99/mo', resolution: '720p HD', screens: '1 Screen', icon: CreditCard },
    { name: 'Standard', price: '$13.99/mo', resolution: '1080p Full HD', screens: '2 Screens', icon: Award },
    { name: 'Premium', price: '$19.99/mo', resolution: '4K Ultra HD + HDR', screens: '4 Screens', icon: Sparkles }
  ];

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      showToast('Name cannot be empty.', 'error');
      return;
    }
    updateProfile({
      name: username,
      avatar: selectedAvatar,
      favoriteGenres,
      settings
    });
  };

  const handleGenreToggle = (genre) => {
    setFavoriteGenres(prev => {
      if (prev.includes(genre)) {
        return prev.filter(x => x !== genre);
      }
      return [...prev, genre];
    });
  };

  const handleSettingChange = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleUpgradePlan = (planName) => {
    if (user?.subscriptionPlan === planName) {
      showToast(`You are already subscribed to ${planName}.`, 'info');
      return;
    }
    updateSubscription(planName);
  };

  if (!user) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center p-6 text-center text-gray-400">
        Please sign in to view your profile settings.
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pt-24 pb-16 px-6 sm:px-12 md:px-16 select-none">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        
        {/* Title */}
        <div className="flex flex-col gap-2 border-b border-white/5 pb-5">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
            Account <span className="text-accent">Profile</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 font-medium">Manage details, customized preferences, and subscription options</p>
        </div>

        {/* Outer Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Block: Account Details Form */}
          <div className="lg:col-span-2 flex flex-col gap-8 bg-darkCard/40 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md">
            <h3 className="text-white font-bold text-base uppercase tracking-wide border-l-4 border-accent pl-3">
              Profile Settings
            </h3>
            
            <form onSubmit={handleSaveProfile} className="flex flex-col gap-6 text-sm">
              {/* Profile Avatar selection picker */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-gray-300 uppercase tracking-wide">Select Avatar</span>
                <div className="flex flex-wrap gap-4 items-center mt-1">
                  {avatars.map((av, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedAvatar(av)}
                      className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 cursor-pointer transition-all ${
                        selectedAvatar === av ? 'border-accent scale-105 shadow-accent-glow' : 'border-transparent hover:border-white/20'
                      }`}
                    >
                      <img src={av} alt={`Avatar option ${idx + 1}`} className="w-full h-full object-cover" />
                      {selectedAvatar === av && (
                        <div className="absolute inset-0 bg-accent/25 flex items-center justify-center">
                          <Check size={16} className="text-white stroke-[3.5]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Username Input */}
              <div className="flex flex-col gap-2 max-w-md">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wide">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 focus:border-accent rounded-xl px-4 py-3 text-white focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* Preferences: Favorite Genres */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-gray-300 uppercase tracking-wide flex items-center gap-1.5">
                  <Heart size={14} className="text-accent fill-current" />
                  Favorite Genres
                </span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {ALL_GENRES.map((g) => {
                    const selected = favoriteGenres.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => handleGenreToggle(g)}
                        className={`px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-all ${
                          selected 
                            ? 'bg-accent/15 border-accent/30 text-accent font-semibold' 
                            : 'bg-black/40 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Toggles Checkboxes settings */}
              <div className="flex flex-col gap-3 pt-3 border-t border-white/5">
                <span className="text-xs font-bold text-gray-300 uppercase tracking-wide">Playback Settings</span>
                <div className="flex flex-col gap-3 mt-1 text-gray-400 text-xs sm:text-sm">
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={settings.autoplayNext}
                      onChange={() => handleSettingChange('autoplayNext')}
                      className="accent-accent w-4 h-4 rounded cursor-pointer"
                    />
                    Autoplay next episode automatically
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={settings.autoplayTrailers}
                      onChange={() => handleSettingChange('autoplayTrailers')}
                      className="accent-accent w-4 h-4 rounded cursor-pointer"
                    />
                    Autoplay trailer video previews in banner rows
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={() => handleSettingChange('emailNotifications')}
                      className="accent-accent w-4 h-4 rounded cursor-pointer"
                    />
                    Send weekly newsletter announcements
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="bg-accent hover:bg-accent-hover text-white font-bold py-3 px-6 rounded-xl cursor-pointer transition-colors shadow-premium hover:shadow-accent-glow max-w-xs mt-4 text-xs sm:text-sm"
              >
                Save Profile Changes
              </button>
            </form>
          </div>

          {/* Right Block: Billing Subscriptions */}
          <div className="flex flex-col gap-8 bg-darkCard/40 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md">
            <h3 className="text-white font-bold text-base uppercase tracking-wide border-l-4 border-accent pl-3">
              Subscription
            </h3>
            
            <div className="flex flex-col gap-4 text-sm">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider">Current Tier</span>
                  <span className="text-base font-extrabold text-white uppercase">{user.subscriptionPlan}</span>
                </div>
                <div className="bg-accent/10 border border-accent/25 text-accent p-2.5 rounded-xl">
                  <Shield size={20} />
                </div>
              </div>

              {/* Price plan list */}
              <div className="flex flex-col gap-3 mt-2">
                {subscriptionPlans.map((plan) => {
                  const isCurrent = user.subscriptionPlan.toLowerCase() === plan.name.toLowerCase();
                  const PlanIcon = plan.icon;
                  return (
                    <div
                      key={plan.name}
                      className={`p-4 rounded-xl border flex flex-col gap-2.5 relative transition-colors ${
                        isCurrent 
                          ? 'border-accent bg-accent/5' 
                          : 'border-white/5 bg-black/40 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-white flex items-center gap-1.5">
                          <PlanIcon size={16} className={isCurrent ? 'text-accent' : 'text-gray-400'} />
                          {plan.name}
                        </span>
                        <span className="font-bold text-gray-300 text-xs">{plan.price}</span>
                      </div>
                      <div className="text-xs text-gray-500 flex flex-col gap-1">
                        <span>• Up to {plan.resolution} quality</span>
                        <span>• Stream on {plan.screens}</span>
                      </div>
                      {!isCurrent && (
                        <button
                          onClick={() => handleUpgradePlan(plan.name)}
                          className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-2 rounded-lg border border-white/10 transition-all text-xs cursor-pointer mt-2"
                        >
                          Select {plan.name}
                        </button>
                      )}
                      {isCurrent && (
                        <span className="text-[10px] text-accent font-extrabold text-center uppercase tracking-widest mt-2 bg-accent/10 py-1.5 rounded-lg">
                          Active Membership
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Watch History Block */}
          <div className="lg:col-span-3 flex flex-col gap-6 bg-darkCard/40 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md mt-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <h3 className="text-white font-bold text-base uppercase tracking-wide border-l-4 border-accent pl-3">
                Watch History
              </h3>
              {user.watchHistory && user.watchHistory.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="text-xs text-gray-500 hover:text-accent font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 size={14} />
                  Clear all history
                </button>
              )}
            </div>

            {user.watchHistory && user.watchHistory.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                {user.watchHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-2 group cursor-pointer"
                    onClick={() => navigate(`/detail/${item.id}`)}
                  >
                    <div className="aspect-[2/3] w-full rounded-xl overflow-hidden bg-black border border-white/5 relative">
                      <img src={item.poster} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider bg-accent px-2.5 py-1 rounded">Watch Again</span>
                      </div>
                    </div>
                    <span className="text-xs text-white font-semibold truncate group-hover:text-accent transition-colors">{item.title}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-600 italic">No watch history found. Explore titles on the home page to start watching!</p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
