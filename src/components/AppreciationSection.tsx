import React, { useState } from 'react';
import { appreciationCards as initialCards } from '../config/giftConfig';
import { AppreciationCard } from '../types';
import { Gift, Heart, Sparkles, Laugh, Smile, Camera, HeartHandshake, ChevronRight, Edit3, Check, X, MailOpen, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AppreciationSectionProps {
  partnerName: string;
  senderName: string;
}

export const AppreciationSection: React.FC<AppreciationSectionProps> = ({ partnerName, senderName }) => {
  const [cards, setCards] = useState<AppreciationCard[]>(initialCards);
  const [openedCards, setOpenedCards] = useState<Record<string, boolean>>({});
  const [selectedCard, setSelectedCard] = useState<AppreciationCard | null>(null);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editTempText, setEditTempText] = useState<string>('');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-pink-500" />;
      case 'Laugh':
        return <Laugh className="w-5 h-5 text-rose-500" />;
      case 'Smile':
        return <Smile className="w-5 h-5 text-purple-500" />;
      case 'Gift':
        return <Gift className="w-5 h-5 text-pink-500" />;
      case 'Camera':
        return <Camera className="w-5 h-5 text-indigo-500" />;
      default:
        return <Heart className="w-5 h-5 text-rose-500" />;
    }
  };

  const handleCardClick = (card: AppreciationCard) => {
    if (!openedCards[card.id]) {
      setOpenedCards((prev) => ({ ...prev, [card.id]: true }));
      confetti({
        particleCount: 35,
        spread: 45,
        origin: { y: 0.6 },
        colors: ['#f472b6', '#fb7185', '#fce7f3'],
      });
    }
    setSelectedCard(card);
  };

  const handleSaveEdit = (id: string) => {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, fullMessage: editTempText } : c))
    );
    if (selectedCard && selectedCard.id === id) {
      setSelectedCard((prev) => (prev ? { ...prev, fullMessage: editTempText } : null));
    }
    setEditingCardId(null);
  };

  return (
    <section id="appreciation" className="py-16 md:py-24 px-4 bg-gradient-to-b from-purple-50/30 via-pink-50/50 to-transparent">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-700 text-xs font-bold font-rounded mb-3">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>Letters From Aanchal</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-sans text-slate-800 mb-3">
            Things I Appreciate About You 💌
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans max-w-lg mx-auto">
            Click on any envelope to unseal a heartfelt message written for {partnerName}!
          </p>
        </div>

        {/* Envelope Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {cards.map((card) => {
            const isOpen = openedCards[card.id];
            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card)}
                className={`group cursor-pointer rounded-3xl p-6 border-2 transition-all duration-300 relative overflow-hidden shadow-sm hover:shadow-xl ${
                  isOpen
                    ? 'bg-white border-pink-300 ring-2 ring-pink-100'
                    : 'bg-gradient-to-br from-white via-pink-50/50 to-rose-50/30 border-pink-200 hover:border-pink-400 hover:scale-[1.02]'
                }`}
              >
                {/* Envelope Status Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-pink-100 flex items-center justify-center">
                    {getIcon(card.iconName)}
                  </div>
                  <span
                    className={`text-[10px] font-bold font-rounded px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      isOpen
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-pink-100 text-pink-700 group-hover:bg-pink-200'
                    }`}
                  >
                    {isOpen ? (
                      <>
                        <MailOpen className="w-3 h-3 text-emerald-600" /> Opened
                      </>
                    ) : (
                      <>
                        <Lock className="w-3 h-3 text-pink-500" /> Tap to Open
                      </>
                    )}
                  </span>
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-pink-500 font-rounded block mb-1">
                  {card.category}
                </span>

                <h3 className="text-lg font-bold text-slate-800 font-sans mb-2 group-hover:text-pink-600 transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs text-slate-500 font-sans line-clamp-2 mb-4 leading-relaxed">
                  {isOpen ? card.fullMessage : card.shortPreview}
                </p>

                <div className="flex items-center gap-1 text-xs font-bold text-pink-600 font-rounded group-hover:translate-x-1 transition-transform">
                  <span>{isOpen ? 'Read Full Note' : 'Unseal Letter'}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for Reading/Editing Selected Letter */}
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="max-w-lg w-full bg-white border border-pink-200 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold flex items-center justify-center transition-colors"
                aria-label="Close message"
              >
                ✕
              </button>

              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 rounded-xl bg-pink-100">
                  {getIcon(selectedCard.iconName)}
                </div>
                <div>
                  <span className="text-xs font-bold text-pink-500 uppercase tracking-wider font-rounded block">
                    {selectedCard.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-800 font-sans">
                    {selectedCard.title}
                  </h3>
                </div>
              </div>

              {/* Message Body */}
              {editingCardId === selectedCard.id ? (
                <div className="mt-4 mb-6">
                  <label className="text-xs font-bold text-pink-600 block mb-1 font-rounded">
                    Edit Note Message for {partnerName}:
                  </label>
                  <textarea
                    value={editTempText}
                    onChange={(e) => setEditTempText(e.target.value)}
                    rows={5}
                    className="w-full p-3 border border-pink-300 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-400 font-sans"
                  />
                  <div className="flex gap-2 justify-end mt-3">
                    <button
                      onClick={() => setEditingCardId(null)}
                      className="px-4 py-1.5 rounded-full text-xs font-bold font-rounded text-slate-500 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveEdit(selectedCard.id)}
                      className="px-4 py-1.5 rounded-full text-xs font-bold font-rounded bg-pink-500 text-white hover:bg-pink-600 flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="my-6 p-5 bg-pink-50/60 border border-pink-200/80 rounded-2xl text-slate-700 text-sm font-sans leading-relaxed relative">
                  <p className="whitespace-pre-line text-slate-800">
                    {selectedCard.fullMessage}
                  </p>
                  {selectedCard.placeholderNotice && (
                    <div className="mt-4 pt-3 border-t border-pink-200/60 flex items-center justify-between text-[11px] text-pink-500 font-sans italic">
                      <span>{selectedCard.placeholderNotice}</span>
                      <button
                        onClick={() => {
                          setEditingCardId(selectedCard.id);
                          setEditTempText(selectedCard.fullMessage);
                        }}
                        className="not-italic font-bold font-rounded px-2.5 py-1 rounded-lg bg-white border border-pink-300 text-pink-600 hover:bg-pink-100 transition-colors flex items-center gap-1 text-[10px]"
                      >
                        <Edit3 className="w-3 h-3" /> Quick Edit Live
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-between items-center text-xs font-bold text-pink-600 font-handwriting text-lg">
                <span>With all my love, {senderName} 💖</span>
                <button
                  onClick={() => setSelectedCard(null)}
                  className="px-5 py-2 rounded-full bg-pink-500 hover:bg-pink-600 text-white text-xs font-sans font-bold shadow transition-colors"
                >
                  Close Letter
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
