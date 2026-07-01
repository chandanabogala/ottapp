import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Camera, Tv, Video, Send, Film } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const Footer = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || email.trim() === '') return;
    showToast(`Subscribed successfully with: ${email}!`, 'success');
    setEmail('');
  };

  const footerSections = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '#' },
        { name: 'Careers', path: '#' },
        { name: 'Press Kit', path: '#' },
        { name: 'StreamVerse Original', path: '#' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'FAQ', path: '#' },
        { name: 'Contact Us', path: '#' },
        { name: 'Help Center', path: '#' },
        { name: 'Supported Devices', path: '#' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms of Use', path: '#' },
        { name: 'Privacy Policy', path: '#' },
        { name: 'Cookie Preferences', path: '#' },
        { name: 'Corporate Info', path: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-[#070707] border-t border-white/5 pt-16 pb-8 px-6 sm:px-12 md:px-16 text-gray-400 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8 pb-12 border-b border-white/5">
        
        {/* About column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 group self-start">
            <Film className="text-accent group-hover:rotate-12 transition-transform" size={22} />
            <span className="font-extrabold text-white text-lg tracking-tight uppercase">
              Stream<span className="text-accent">Verse</span>
            </span>
          </Link>
          <p className="text-sm text-gray-400 max-w-sm leading-relaxed mt-2">
            Experience premium entertainment on the next-generation streaming network. Unlimited movies, TV series, blockbusters, and live shows tailored to your viewing tastes.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="#" className="hover:text-accent hover:scale-110 transition-all p-2 rounded-xl bg-white/5 border border-white/5" aria-label="Website">
              <Globe size={16} />
            </a>
            <a href="#" className="hover:text-accent hover:scale-110 transition-all p-2 rounded-xl bg-white/5 border border-white/5" aria-label="Media">
              <Camera size={16} />
            </a>
            <a href="#" className="hover:text-accent hover:scale-110 transition-all p-2 rounded-xl bg-white/5 border border-white/5" aria-label="Broadcast">
              <Tv size={16} />
            </a>
            <a href="#" className="hover:text-accent hover:scale-110 transition-all p-2 rounded-xl bg-white/5 border border-white/5" aria-label="Streams">
              <Video size={16} />
            </a>
          </div>
        </div>


        {/* Link Sections */}
        {footerSections.map((section, idx) => (
          <div key={idx} className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">{section.title}</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              {section.links.map((link, lIdx) => (
                <a
                  key={lIdx}
                  href={link.path}
                  className="hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        ))}

        {/* Newsletter subscribe */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase">Stay Updated</h4>
          <p className="text-xs text-gray-400 leading-normal">
            Subscribe to our weekly news briefs for exclusive trailer reveals and early release announcements.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-stretch gap-2 mt-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="bg-darkCard border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-accent flex-1 transition-colors"
              required
            />
            <button
              type="submit"
              className="bg-accent hover:bg-accent-hover text-white px-3.5 rounded-xl cursor-pointer flex items-center justify-center transition-colors shadow-premium hover:shadow-accent-glow"
              aria-label="Subscribe"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Copyright branding */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 pt-8 gap-4">
        <p>© 2026 StreamVerse Inc. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-gray-300 transition-colors">Security</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Sitemap</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Cookies Settings</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
