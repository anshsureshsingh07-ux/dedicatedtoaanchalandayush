import React, { useState } from 'react';
import { Heart, ArrowUp, Sparkles, Share2, Check } from 'lucide-react';

interface FooterProps {
  partnerName: string;
  senderName: string;
}

export const Footer: React.FC<FooterProps> = ({ partnerName, senderName }) => {
  const [copied, setCopied] = useState<boolean>(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `For ${partnerName} 💗`,
          text: `A special birthday gift website made with love by ${senderName} for ${partnerName}! 🎂✨`,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore
    }
  };

  return (
    <footer className="py-12 px-4 border-t border-pink-200/60 bg-white/60 backdrop-blur-md relative z-20">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-pink-500" />
            <span className="font-handwriting text-2xl font-bold text-pink-700">
              For {partnerName} 💗
            </span>
          </div>
          <p className="text-xs text-slate-500 font-sans">
            Made with love by <strong className="text-pink-600 font-semibold">{senderName}</strong> for {partnerName}’s special birthday.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink-100 hover:bg-pink-200 border border-pink-200 text-pink-700 text-xs font-bold font-rounded transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-pink-500" />
                <span>Share Website 💌</span>
              </>
            )}
          </button>

          <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-pink-50 border border-pink-200 text-pink-700 text-xs font-bold font-rounded">
            <span>Made with 💗 by {senderName}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white shadow hover:shadow-md transition-all group"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
