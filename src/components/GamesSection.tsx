import React, { useState } from 'react';
import {
  whoKnowsWhoQuestions,
  coupleChallenges,
  thisOrThatItems,
} from '../config/giftConfig';
import { Gamepad2, Shuffle, Sparkles, CheckCircle2, Heart, Award, Flame, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GamesSectionProps {
  partnerName: string;
  senderName: string;
}

export const GamesSection: React.FC<GamesSectionProps> = ({ partnerName, senderName }) => {
  const [activeTab, setActiveTab] = useState<'who-knows' | 'challenges' | 'this-that'>('who-knows');

  // Game 1 state
  const [whoKnowsAnswers, setWhoKnowsAnswers] = useState<Record<number, string>>({});
  const [whoKnowsScore, setWhoKnowsScore] = useState<number>(0);

  // Game 2 state
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState<number>(0);
  const [completedChallengesCount, setCompletedChallengesCount] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);

  // Game 3 state
  const [thisOrThatSelections, setThisOrThatSelections] = useState<Record<number, 'A' | 'B'>>({});

  const handleWhoKnowsPick = (qId: number, choice: string) => {
    setWhoKnowsAnswers((prev) => ({ ...prev, [qId]: choice }));
    setWhoKnowsScore((prev) => prev + 1);
  };

  const handleNewChallenge = () => {
    setIsSpinning(true);
    setTimeout(() => {
      let nextIdx = Math.floor(Math.random() * coupleChallenges.length);
      if (nextIdx === currentChallengeIdx) {
        nextIdx = (currentChallengeIdx + 1) % coupleChallenges.length;
      }
      setCurrentChallengeIdx(nextIdx);
      setIsSpinning(false);
    }, 250);
  };

  const handleCompleteChallenge = () => {
    setCompletedChallengesCount((prev) => prev + 1);
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#e879f9', '#fb7185'],
    });
  };

  const handleThisOrThatSelect = (itemId: number, pick: 'A' | 'B') => {
    setThisOrThatSelections((prev) => ({ ...prev, [itemId]: pick }));
  };

  const currentChallenge = coupleChallenges[currentChallengeIdx];

  return (
    <section id="games" className="py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-100/80 border border-purple-200 text-purple-700 text-xs font-bold font-rounded mb-3">
            <Gamepad2 className="w-3.5 h-3.5 text-purple-500" />
            <span>Interactive Couple Arena</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-sans text-slate-800 mb-3">
            Games & Challenges 🎮
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans max-w-lg mx-auto">
            Interactive mini-games designed to make you both laugh, share sweet memories, and play together!
          </p>
        </div>

        {/* Sub-Tab Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 bg-white/80 backdrop-blur-md p-1.5 rounded-2xl border border-pink-200 shadow-sm max-w-xl mx-auto">
          <button
            onClick={() => setActiveTab('who-knows')}
            className={`flex-1 min-w-[130px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-rounded transition-all ${
              activeTab === 'who-knows'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                : 'text-slate-600 hover:text-pink-600 hover:bg-pink-50'
            }`}
          >
            Who Knows Who 💭
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className={`flex-1 min-w-[130px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-rounded transition-all ${
              activeTab === 'challenges'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                : 'text-slate-600 hover:text-pink-600 hover:bg-pink-50'
            }`}
          >
            Couple Challenge 🎲
          </button>
          <button
            onClick={() => setActiveTab('this-that')}
            className={`flex-1 min-w-[130px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-rounded transition-all ${
              activeTab === 'this-that'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                : 'text-slate-600 hover:text-pink-600 hover:bg-pink-50'
            }`}
          >
            This or That 💕
          </button>
        </div>

        {/* Game 1: Who Knows Who Better */}
        {activeTab === 'who-knows' && (
          <div className="bg-white/90 backdrop-blur-xl border border-pink-200 rounded-3xl p-6 sm:p-8 shadow-xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-pink-100">
              <div>
                <h3 className="text-xl font-bold text-slate-800 font-sans">
                  Game 1: Who Knows Who Better?
                </h3>
                <p className="text-xs text-slate-500 font-sans">
                  Tap who fits each description best!
                </p>
              </div>
              <div className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-bold font-rounded">
                Answered: {Object.keys(whoKnowsAnswers).length}/{whoKnowsWhoQuestions.length}
              </div>
            </div>

            <div className="space-y-6">
              {whoKnowsWhoQuestions.map((q) => {
                const selected = whoKnowsAnswers[q.id];
                return (
                  <div key={q.id} className="bg-pink-50/50 border border-pink-100 rounded-2xl p-4 sm:p-5">
                    <p className="font-semibold text-slate-800 font-sans mb-3 text-sm sm:text-base">
                      {q.question}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-2">
                      <button
                        onClick={() => handleWhoKnowsPick(q.id, partnerName)}
                        className={`py-2.5 px-4 rounded-xl text-sm font-bold font-rounded transition-all border ${
                          selected === partnerName
                            ? 'bg-pink-500 text-white border-pink-600 shadow-sm scale-[1.02]'
                            : 'bg-white text-slate-700 border-pink-200 hover:bg-pink-100/50'
                        }`}
                      >
                        {partnerName} 👑
                      </button>

                      <button
                        onClick={() => handleWhoKnowsPick(q.id, senderName)}
                        className={`py-2.5 px-4 rounded-xl text-sm font-bold font-rounded transition-all border ${
                          selected === senderName
                            ? 'bg-rose-500 text-white border-rose-600 shadow-sm scale-[1.02]'
                            : 'bg-white text-slate-700 border-pink-200 hover:bg-pink-100/50'
                        }`}
                      >
                        {senderName} 💖
                      </button>
                    </div>

                    {selected && (
                      <p className="text-xs text-pink-600 font-medium font-sans mt-2 animate-in fade-in">
                        {q.funComment}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Game 2: Couple Challenge */}
        {activeTab === 'challenges' && (
          <div className="bg-white/90 backdrop-blur-xl border border-pink-200 rounded-3xl p-6 sm:p-8 shadow-xl text-center animate-in fade-in duration-200">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold font-rounded mb-4">
              <Flame className="w-3.5 h-3.5 text-rose-500" />
              <span>Challenge Generator</span>
            </div>

            <h3 className="text-2xl font-bold text-slate-800 font-sans mb-2">
              Random Couple Challenge
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-8 max-w-md mx-auto font-sans">
              Press the button below to draw a sweet or funny real-time challenge!
            </p>

            {/* Challenge Card Container */}
            <div
              className={`bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 border-2 border-pink-200 rounded-2xl p-6 sm:p-8 mb-8 shadow-inner transition-transform duration-300 ${
                isSpinning ? 'scale-95 opacity-50' : 'scale-100 opacity-100'
              }`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-pink-600 font-rounded block mb-2">
                Challenge #{currentChallenge.id} • {currentChallenge.category.toUpperCase()}
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-slate-800 font-sans mb-3">
                {currentChallenge.title}
              </h4>
              <p className="text-base sm:text-lg text-slate-700 font-sans font-medium leading-relaxed max-w-lg mx-auto">
                "{currentChallenge.prompt}"
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <button
                onClick={handleNewChallenge}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold font-rounded text-xs sm:text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
              >
                <Shuffle className="w-4 h-4" />
                <span>New Challenge 🎲</span>
              </button>

              <button
                onClick={handleCompleteChallenge}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold font-rounded text-xs sm:text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Done! Mark Completed ✨</span>
              </button>
            </div>

            <p className="text-xs font-bold text-pink-600 font-rounded">
              🏆 Completed Challenges Today: {completedChallengesCount}
            </p>
          </div>
        )}

        {/* Game 3: This or That */}
        {activeTab === 'this-that' && (
          <div className="bg-white/90 backdrop-blur-xl border border-pink-200 rounded-3xl p-6 sm:p-8 shadow-xl animate-in fade-in duration-200">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-800 font-sans mb-1">
                This or That 💕
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-sans">
                Choose your favorite vibes side-by-side!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {thisOrThatItems.map((item) => {
                const pick = thisOrThatSelections[item.id];
                return (
                  <div key={item.id} className="bg-pink-50/60 border border-pink-200/80 rounded-2xl p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-pink-500 font-rounded block mb-2">
                      {item.tag}
                    </span>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleThisOrThatSelect(item.id, 'A')}
                        className={`p-3 rounded-xl border-2 transition-all text-center ${
                          pick === 'A'
                            ? 'bg-pink-500 text-white border-pink-600 shadow-md font-bold scale-[1.02]'
                            : 'bg-white text-slate-700 border-pink-100 hover:border-pink-300'
                        }`}
                      >
                        <span className="text-2xl block mb-1">{item.iconA}</span>
                        <span className="text-xs font-sans font-semibold">{item.optionA}</span>
                      </button>

                      <button
                        onClick={() => handleThisOrThatSelect(item.id, 'B')}
                        className={`p-3 rounded-xl border-2 transition-all text-center ${
                          pick === 'B'
                            ? 'bg-purple-500 text-white border-purple-600 shadow-md font-bold scale-[1.02]'
                            : 'bg-white text-slate-700 border-pink-100 hover:border-pink-300'
                        }`}
                      >
                        <span className="text-2xl block mb-1">{item.iconB}</span>
                        <span className="text-xs font-sans font-semibold">{item.optionB}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
