import React, { useState } from 'react';
import { Heart, Sparkles, Gift, ArrowDown, Calendar, Smile, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeroSectionProps {
  partnerName: string;
  senderName: string;
  heroHeading: string;
  heroSubtitle: string;
  madeWithLoveBadge: string;
  onOpenGift: () => void;
  isGiftOpened: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  partnerName,
  senderName,
  heroHeading,
  heroSubtitle,
  madeWithLoveBadge,
  onOpenGift,
  isGiftOpened,
}) => {
  const [hasClicked, setHasClicked] = useState<boolean>(isGiftOpened);

  const handleGiftClick = () => {
    setHasClicked(true);

    // Fire soft confetti celebration burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#fb7185', '#e879f9', '#fce7f3', '#fef08a'],
    });

    onOpenGift();

    // Smooth scroll down to first content section
    setTimeout(() => {
      const quizEl = document.getElementById('quiz');
      if (quizEl) {
        quizEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 400);
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto text-center relative z-20">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-pink-200 shadow-sm text-xs md:text-sm font-semibold text-pink-700 font-rounded mb-6 animate-float">
          <Sparkles className="w-4 h-4 text-pink-500 fill-pink-500" />
          <span>{madeWithLoveBadge}</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
        </div>

        {/* Hero Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-sans tracking-tight text-slate-800 mb-6 leading-tight">
          <span className="block font-handwriting text-5xl sm:text-7xl md:text-8xl bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent py-1">
            Happy Birthday, {partnerName}! 🎂💗
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-600 font-sans font-medium mb-10 leading-relaxed">
          {heroSubtitle}
        </p>

        {/* Open Your Gift CTA Button */}
        <div className="flex flex-col items-center justify-center gap-4 mb-16">
          <button
            onClick={handleGiftClick}
            className={`group relative inline-flex items-center gap-3 px-8 py-4 rounded-full text-lg font-bold font-rounded text-white transition-all shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 ${
              hasClicked
                ? 'bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 ring-4 ring-pink-200'
                : 'bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 animate-pulse-glow'
            }`}
          >
            <Gift className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
            <span>{hasClicked ? 'Explore Your Gift 💌' : 'Open Your Gift 💌'}</span>
            <Heart className="w-5 h-5 text-white fill-white group-hover:scale-125 transition-transform" />
          </button>

          {hasClicked && (
            <p className="text-xs font-semibold text-pink-600 font-sans flex items-center gap-1 animate-bounce">
              <span>Scroll down to explore all your surprise sections!</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </p>
          )}
        </div>

        {/* Love Stats Mini Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto text-left">
          <div className="bg-white/80 backdrop-blur-md border border-pink-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-pink-500 mb-1">
              <Heart className="w-4 h-4 fill-pink-500" />
              <span className="text-xs font-bold uppercase font-rounded tracking-wider text-pink-600">Created By</span>
            </div>
            <p className="text-lg font-bold text-slate-800 font-sans">{senderName}</p>
            <p className="text-[11px] text-slate-500">With 100% genuine love & care</p>
          </div>

          <div className="bg-white/80 backdrop-blur-md border border-pink-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-rose-500 mb-1">
              <Calendar className="w-4 h-4 text-rose-500" />
              <span className="text-xs font-bold uppercase font-rounded tracking-wider text-rose-600">Special Today</span>
            </div>
            <p className="text-lg font-bold text-slate-800 font-sans">{partnerName}’s Day 🎈</p>
            <p className="text-[11px] text-slate-500">Celebrating your existence</p>
          </div>

          <div className="col-span-2 sm:col-span-1 bg-white/80 backdrop-blur-md border border-pink-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-purple-500 mb-1">
              <Award className="w-4 h-4 text-purple-500" />
              <span className="text-xs font-bold uppercase font-rounded tracking-wider text-purple-600">Official Title</span>
            </div>
            <p className="text-lg font-bold text-slate-800 font-sans">Best Human Ever 👑</p>
            <p className="text-[11px] text-slate-500">Awarded by {senderName}</p>
          </div>
        </div>

      </div>
    </section>
  );
};
