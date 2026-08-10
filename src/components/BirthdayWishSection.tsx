import React, { useState } from 'react';
import { birthdayWishData as initialWish } from '../config/giftConfig';
import { Cake, Heart, Sparkles, Gift, Edit3, Check, Flame, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BirthdayWishSectionProps {
  partnerName: string;
  senderName: string;
}

export const BirthdayWishSection: React.FC<BirthdayWishSectionProps> = ({
  partnerName,
  senderName,
}) => {
  const [wishData, setWishData] = useState(initialWish);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [tempMessage, setTempMessage] = useState<string>(wishData.personalMessage);
  const [candlesBlown, setCandlesBlown] = useState<boolean>(false);

  const handleOpenWish = () => {
    setIsOpened(true);

    // Confetti explosion
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f472b6', '#e879f9', '#fb7185', '#fef08a'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f472b6', '#e879f9', '#fb7185', '#fef08a'],
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleBlowCandles = () => {
    setCandlesBlown(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#fb7185', '#fce7f3', '#fef08a', '#c084fc'],
    });
  };

  const handleSaveMessage = () => {
    setWishData((prev) => ({ ...prev, personalMessage: tempMessage }));
    setIsEditing(false);
  };

  return (
    <section id="birthday-wish" className="py-16 md:py-24 px-4 relative">
      <div className="max-w-3xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink-100/80 border border-pink-200 text-pink-700 text-xs font-bold font-rounded mb-3">
            <Cake className="w-3.5 h-3.5 text-pink-500" />
            <span>Grand Finale</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-sans text-slate-800 mb-3">
            {wishData.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans max-w-lg mx-auto">
            {wishData.subheading}
          </p>
        </div>

        {/* Sealed / Unsealed Card */}
        {!isOpened ? (
          <div className="bg-gradient-to-br from-white via-pink-50 to-purple-50 border-2 border-pink-200/90 rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-pink-400 to-rose-400 p-1 shadow-lg mb-6 animate-bounce">
              <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                <Gift className="w-10 h-10 text-pink-500" />
              </div>
            </div>

            <h3 className="font-handwriting text-4xl text-pink-700 font-bold mb-3">
              A Special Birthday Note
            </h3>
            <p className="text-sm text-slate-600 font-sans mb-8 max-w-md mx-auto">
              Aanchal has sealed a special birthday message for Ayush inside. Click the button below to open it!
            </p>

            <button
              onClick={handleOpenWish}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-base sm:text-lg font-bold font-rounded text-white bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              <Gift className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
              <span>Open My Birthday Wish 💌</span>
              <Heart className="w-5 h-5 text-white fill-white group-hover:scale-125 transition-transform" />
            </button>
          </div>
        ) : (
          /* Unsealed Birthday Letter */
          <div className="bg-white/95 backdrop-blur-xl border border-pink-200 rounded-3xl p-6 sm:p-10 shadow-2xl animate-in zoom-in-95 duration-300 relative overflow-hidden">
            
            {/* Top Ribbon */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-pink-500 to-rose-500 text-white text-[11px] font-bold font-rounded px-4 py-1 rounded-bl-2xl shadow-sm">
              Birthday Wish 🎂
            </div>

            {/* Virtual Birthday Cake Interaction */}
            <div className="text-center mb-8 pb-6 border-b border-pink-100">
              <div
                onClick={handleBlowCandles}
                className="inline-block cursor-pointer p-4 rounded-2xl bg-pink-50 border border-pink-200 hover:bg-pink-100 transition-all group"
                title="Click to blow out candles!"
              >
                <div className="relative inline-block text-5xl mb-2">
                  {!candlesBlown ? (
                    <div className="flex justify-center gap-1 mb-1 animate-pulse">
                      <Flame className="w-5 h-5 text-amber-500 fill-amber-400" />
                      <Flame className="w-5 h-5 text-amber-500 fill-amber-400" />
                      <Flame className="w-5 h-5 text-amber-500 fill-amber-400" />
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-pink-600 block mb-1">✨ Wish Granted! ✨</span>
                  )}
                  🎂
                </div>
                <p className="text-xs font-bold font-rounded text-pink-600 group-hover:text-pink-800">
                  {!candlesBlown ? 'Tap the cake to blow out candles! 🕯️' : '🎉 Candles blown out! Make a wish, Ayush!'}
                </p>
              </div>
            </div>

            {/* Letter Content */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="font-handwriting text-3xl font-bold text-pink-700">
                  Dearest {partnerName},
                </span>
                {!isEditing && (
                  <button
                    onClick={() => {
                      setIsEditing(true);
                      setTempMessage(wishData.personalMessage);
                    }}
                    className="text-xs font-bold font-rounded text-pink-600 hover:text-pink-800 bg-pink-50 px-3 py-1 rounded-full border border-pink-200 flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Message
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="mb-4">
                  <textarea
                    value={tempMessage}
                    onChange={(e) => setTempMessage(e.target.value)}
                    rows={6}
                    className="w-full p-4 border border-pink-300 rounded-2xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                  <div className="flex justify-end gap-2 mt-2">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-1.5 rounded-full text-xs font-bold font-rounded text-slate-500 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveMessage}
                      className="px-4 py-1.5 rounded-full text-xs font-bold font-rounded bg-pink-500 text-white hover:bg-pink-600 flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Save Message
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-pink-50/70 border border-pink-200/80 rounded-2xl text-slate-800 text-sm sm:text-base font-sans leading-relaxed whitespace-pre-line mb-6">
                  {wishData.personalMessage}
                </div>
              )}

              {/* Wishes List */}
              <div className="space-y-2 mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-pink-600 font-rounded mb-3">
                  My Birthday Wishes For You:
                </h4>
                {wishData.wishesList.map((wish, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 bg-white border border-pink-100 rounded-xl text-xs sm:text-sm text-slate-700 font-sans font-medium"
                  >
                    <span>{wish}</span>
                  </div>
                ))}
              </div>

              {/* Closing Signature */}
              <div className="text-right pt-4 border-t border-pink-100">
                <p className="text-xs text-slate-500 font-sans mb-1">{wishData.closing}</p>
                <p className="font-handwriting text-3xl font-bold text-pink-600">
                  {wishData.signature}
                </p>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
