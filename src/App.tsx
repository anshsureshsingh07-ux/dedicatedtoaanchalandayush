import React, { useState, useEffect } from 'react';
import { giftConfig } from './config/giftConfig';
import { FloatingHeartsBackground } from './components/FloatingHeartsBackground';
import { Navbar } from './components/Navbar';
import { GiftLoadingModal } from './components/GiftLoadingModal';
import { HeroSection } from './components/HeroSection';
import { QuizSection } from './components/QuizSection';
import { GamesSection } from './components/GamesSection';
import { AppreciationSection } from './components/AppreciationSection';
import { BirthdayWishSection } from './components/BirthdayWishSection';
import { Footer } from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isGiftOpened, setIsGiftOpened] = useState<boolean>(false);

  // Track active section on scroll
  useEffect(() => {
    const sections = ['home', 'quiz', 'games', 'appreciation', 'birthday-wish'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative font-sans text-slate-800 selection:bg-pink-200 selection:text-pink-900 overflow-x-hidden">
      
      {/* Initial Loading Screen */}
      {isLoading && (
        <GiftLoadingModal
          partnerName={giftConfig.partnerName}
          senderName={giftConfig.senderName}
          onLoaded={() => setIsLoading(false)}
        />
      )}

      {/* Floating Canvas Hearts & Click Particles Background */}
      <FloatingHeartsBackground />

      {/* Header Navigation */}
      <Navbar
        partnerName={giftConfig.partnerName}
        senderName={giftConfig.senderName}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Website Content */}
      <main className="relative z-20 space-y-8">
        
        {/* Homepage Hero */}
        <HeroSection
          partnerName={giftConfig.partnerName}
          senderName={giftConfig.senderName}
          heroHeading={giftConfig.heroHeading}
          heroSubtitle={giftConfig.heroSubtitle}
          madeWithLoveBadge={giftConfig.madeWithLoveBadge}
          onOpenGift={() => setIsGiftOpened(true)}
          isGiftOpened={isGiftOpened}
        />

        {/* Section 1: Couple Quiz */}
        <QuizSection
          partnerName={giftConfig.partnerName}
          senderName={giftConfig.senderName}
        />

        {/* Section 2: Games & Challenges */}
        <GamesSection
          partnerName={giftConfig.partnerName}
          senderName={giftConfig.senderName}
        />

        {/* Section 3: Things I Appreciate About You */}
        <AppreciationSection
          partnerName={giftConfig.partnerName}
          senderName={giftConfig.senderName}
        />

        {/* Section 4: Birthday Wishes */}
        <BirthdayWishSection
          partnerName={giftConfig.partnerName}
          senderName={giftConfig.senderName}
        />

      </main>

      {/* Footer */}
      <Footer
        partnerName={giftConfig.partnerName}
        senderName={giftConfig.senderName}
      />

    </div>
  );
}
