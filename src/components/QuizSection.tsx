import React, { useState } from 'react';
import { quizQuestions, quizBrackets } from '../config/giftConfig';
import { QuizQuestion, QuizResultBracket } from '../types';
import { HelpCircle, CheckCircle2, RotateCcw, Heart, Sparkles, Award, ArrowRight, Share2, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizSectionProps {
  partnerName: string;
  senderName: string;
}

export const QuizSection: React.FC<QuizSectionProps> = ({ partnerName, senderName }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [copiedResult, setCopiedResult] = useState<boolean>(false);

  const currentQ: QuizQuestion = quizQuestions[currentIndex];

  const handleSelectOption = (optIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optIdx,
    }));
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Finish quiz
      calculateResult();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const calculateResult = () => {
    // Generate a fun score based on answers (all answers are playful!)
    let totalScore = 0;
    Object.values(selectedAnswers).forEach(() => {
      totalScore += 1; // Each completed question gives points towards duo level
    });

    setScore(totalScore);
    setShowResult(true);

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#f472b6', '#e879f9', '#fb7185'],
    });
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResult(false);
    setScore(0);
    setCopiedResult(false);
  };

  const handleShareResult = async () => {
    const textToShare = `💗 ${partnerName} & ${senderName}'s Birthday Quiz Result:\nRank: ${currentBracket.title} (${currentBracket.badge})\n"${currentBracket.message}"\n\nCheck out the website made for ${partnerName}! ✨`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `For ${partnerName} 💗`,
          text: textToShare,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${textToShare}\n${window.location.href}`);
      setCopiedResult(true);
      setTimeout(() => setCopiedResult(false), 3000);
    } catch {
      // ignore
    }
  };

  // Find result bracket
  const currentBracket: QuizResultBracket =
    quizBrackets.find((b) => score >= b.minScore && score <= b.maxScore) || quizBrackets[2];

  const progressPercent = ((currentIndex + 1) / quizQuestions.length) * 100;

  return (
    <section id="quiz" className="py-16 md:py-24 px-4 bg-gradient-to-b from-transparent via-pink-50/50 to-purple-50/30">
      <div className="max-w-3xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink-100/80 border border-pink-200 text-pink-700 text-xs font-bold font-rounded mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-pink-500" />
            <span>Interactive Couple Quiz</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-sans text-slate-800 mb-3">
            The {partnerName} & {senderName} Quiz 💭
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans max-w-lg mx-auto">
            Test how well you know our hilarious dynamics, silly habits, and shared love language!
          </p>
        </div>

        {/* Main Quiz Box */}
        {!showResult ? (
          <div className="bg-white/90 backdrop-blur-xl border border-pink-200/90 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            
            {/* Top Progress */}
            <div className="flex items-center justify-between text-xs font-bold font-rounded text-pink-600 mb-2">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                Question {currentIndex + 1} of {quizQuestions.length}
              </span>
              <span>{Math.round(progressPercent)}% Completed</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-pink-100 rounded-full h-2.5 mb-8 overflow-hidden p-0.5 border border-pink-200">
              <div
                className="bg-gradient-to-r from-pink-500 to-rose-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Question Card */}
            <div className="mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 font-sans mb-3 leading-snug">
                {currentQ.question}
              </h3>
              <p className="text-xs text-pink-500 font-semibold font-rounded flex items-center gap-1">
                <span>💡 {currentQ.playfulFact}</span>
              </p>
            </div>

            {/* Multiple Choice Options */}
            <div className="space-y-3 mb-8">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[currentQ.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all font-sans text-sm sm:text-base flex items-center justify-between group ${
                      isSelected
                        ? 'bg-pink-50 border-pink-500 text-pink-900 font-semibold shadow-sm scale-[1.01]'
                        : 'bg-white border-pink-100 hover:border-pink-300 text-slate-700 hover:bg-pink-50/50'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                          isSelected
                            ? 'bg-pink-500 text-white'
                            : 'bg-pink-100 text-pink-600 group-hover:bg-pink-200'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{opt.label}</span>
                    </span>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-pink-500 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-pink-100">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl text-xs font-bold font-rounded text-slate-500 hover:text-pink-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Previous
              </button>

              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQ.id] === undefined}
                className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold font-rounded text-white bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span>{currentIndex === quizQuestions.length - 1 ? 'See Results 💗' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Quiz Results View */
          <div className="bg-white/95 backdrop-blur-xl border border-pink-200 rounded-3xl p-8 sm:p-10 text-center shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 mx-auto rounded-full bg-pink-100 border-2 border-pink-300 flex items-center justify-center text-4xl mb-4 shadow-inner">
              {currentBracket.icon}
            </div>

            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-300 text-pink-700 text-xs font-bold font-rounded mb-3">
              <Award className="w-4 h-4 text-pink-500" />
              <span>{currentBracket.badge}</span>
            </div>

            <h3 className="text-3xl font-bold text-slate-800 font-sans mb-2">
              {currentBracket.title}
            </h3>

            <p className="text-sm font-semibold text-pink-600 font-rounded mb-6">
              Quiz Completed! Score: {score}/{quizQuestions.length} Match Points ✨
            </p>

            <div className="bg-pink-50/80 border border-pink-200/80 rounded-2xl p-5 mb-8 text-slate-700 text-sm sm:text-base font-sans leading-relaxed">
              <p className="mb-2">"{currentBracket.message}"</p>
              <p className="text-xs text-pink-500 font-semibold italic">
                — Signed with extra love by {senderName} 💗
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleShareResult}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold font-rounded text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all"
              >
                {copiedResult ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Copied to Clipboard! ✨</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>Share Result 📲</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-pink-200 text-pink-700 font-bold font-rounded text-sm hover:bg-pink-50 hover:scale-105 transition-all shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Quiz Again</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
