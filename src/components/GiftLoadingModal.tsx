import React, { useEffect, useState } from 'react';
import { Gift, Heart, Sparkles } from 'lucide-react';

interface GiftLoadingModalProps {
  partnerName: string;
  senderName: string;
  onLoaded: () => void;
}

export const GiftLoadingModal: React.FC<GiftLoadingModalProps> = ({
  partnerName,
  senderName,
  onLoaded,
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [stageText, setStageText] = useState<string>('Wrapping love and hugs...');

  useEffect(() => {
    const texts = [
      'Wrapping love and hugs...',
      `Preparing Ayush’s surprises...`,
      `Made with 💗 by ${senderName}...`,
      'Almost ready to open! ✨',
    ];

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 12;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);

      const textIdx = Math.min(
        Math.floor((currentProgress / 100) * texts.length),
        texts.length - 1
      );
      setStageText(texts[textIdx]);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          onLoaded();
        }, 400);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [partnerName, senderName, onLoaded]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 p-4">
      <div className="max-w-sm w-full bg-white/90 backdrop-blur-xl border border-pink-200 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-pink-300/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-300/30 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Animated Gift Icon */}
          <div className="relative mb-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-pink-400 via-rose-400 to-purple-400 p-1 shadow-lg animate-bounce">
              <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                <Gift className="w-10 h-10 text-pink-500 animate-pulse" />
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-amber-400 absolute -top-2 -right-2 animate-spin" />
            <Heart className="w-5 h-5 text-rose-400 absolute -bottom-1 -left-2 fill-rose-400 animate-pulse" />
          </div>

          <h2 className="font-handwriting text-3xl font-bold text-pink-700 mb-1">
            For {partnerName} 💗
          </h2>
          <p className="text-xs text-slate-500 mb-6 font-sans">
            A birthday gift made with love by {senderName}
          </p>

          {/* Progress Bar */}
          <div className="w-full bg-pink-100 rounded-full h-3 mb-3 overflow-hidden p-0.5 border border-pink-200">
            <div
              className="bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 h-full rounded-full transition-all duration-200 shadow-inner"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-xs font-semibold text-pink-600 font-rounded flex items-center justify-center gap-1">
            <span>{stageText}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
