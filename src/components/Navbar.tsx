import React, { useState, useEffect } from 'react';
import { Heart, Menu, X, Sparkles, Home, HelpCircle, Gamepad2, Gift, Cake } from 'lucide-react';
import { AudioPlayer } from './AudioPlayer';

interface NavbarProps {
  partnerName: string;
  senderName: string;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  partnerName,
  activeSection,
  setActiveSection,
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, emoji: '🏠' },
    { id: 'quiz', label: 'Quiz', icon: HelpCircle, emoji: '💭' },
    { id: 'games', label: 'Games', icon: Gamepad2, emoji: '🎮' },
    { id: 'appreciation', label: 'Appreciation', icon: Gift, emoji: '💌' },
    { id: 'birthday-wish', label: 'Birthday Wish', icon: Cake, emoji: '🎂' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-pink-200/60 shadow-sm py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-400 to-rose-400 p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
            </div>
          </div>
          <div>
            <span className="font-handwriting text-2xl font-bold bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
              For {partnerName} 💗
            </span>
            <span className="hidden sm:block text-[10px] text-pink-500 font-sans tracking-wide uppercase font-semibold">
              Birthday Gift Edition
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/70 backdrop-blur-md border border-pink-200/60 rounded-full px-3 py-1.5 shadow-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold font-sans transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm scale-105'
                    : 'text-slate-600 hover:text-pink-600 hover:bg-pink-50/80'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Audio Player & Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2">
          <AudioPlayer partnerName={partnerName} />

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full bg-white/80 border border-pink-200 text-pink-600 hover:bg-pink-100 transition-colors shadow-sm"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-pink-200 shadow-xl px-4 py-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-sm'
                    : 'text-slate-700 hover:bg-pink-50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-base">{item.emoji}</span>
                  <span>{item.label}</span>
                </span>
                {isActive && <Sparkles className="w-4 h-4 text-white" />}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
