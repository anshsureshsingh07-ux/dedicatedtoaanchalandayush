import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Music, Volume2, VolumeX, Play, Pause, Sparkles } from 'lucide-react';

interface AudioPlayerProps {
  partnerName: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ partnerName }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.3);
  const [currentTrack, setCurrentTrack] = useState<number>(0);
  const [showTooltip, setShowTooltip] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const tracks = [
    {
      name: `${partnerName}’s Music Box 🎵`,
      notes: [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66], // C4, E4, G4, C5, A4, G4, E4, D4
      tempo: 450,
    },
    {
      name: 'Romantic Chime 🌌',
      notes: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 349.23], // F4, A4, C5, E5, C5, A4, G4, F4
      tempo: 500,
    },
    {
      name: 'Lullaby Breeze 🍃',
      notes: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 392.0], // G4, B4, D5, E5, D5, B4, A4, G4
      tempo: 480,
    },
  ];

  const playNote = useCallback((freq: number) => {
    if (isMuted) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Soft sine wave music box feel
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const now = ctx.currentTime;
      const dur = 1.2;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(volume * 0.15, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + dur);
    } catch {
      // Ignore audio context autoplay restriction edge cases
    }
  }, [isMuted, volume]);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    let noteIdx = 0;
    const track = tracks[currentTrack];

    timerRef.current = window.setInterval(() => {
      const noteFreq = track.notes[noteIdx % track.notes.length];
      playNote(noteFreq);
      noteIdx++;
    }, track.tempo);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, currentTrack, playNote]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <div className="relative z-40">
      <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-md border border-pink-200/80 rounded-full px-3 py-1.5 shadow-sm hover:shadow transition-all">
        <button
          onClick={togglePlay}
          className={`p-1.5 rounded-full text-pink-600 hover:bg-pink-100 transition-colors flex items-center justify-center ${
            isPlaying ? 'bg-pink-100 ring-2 ring-pink-300 animate-pulse' : ''
          }`}
          title={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        >
          {isPlaying ? <Pause className="w-4 h-4 text-pink-600" /> : <Play className="w-4 h-4 text-pink-600 ml-0.5" />}
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="p-1 text-pink-500 hover:text-pink-700 transition-colors"
            title={isMuted ? 'Unmute' : 'Mute'}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-14 h-1 bg-pink-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            title="Music Volume"
            aria-label="Music Volume"
          />
        </div>

        <button
          onClick={() => setShowTooltip((prev) => !prev)}
          className="p-1 text-pink-500 hover:text-pink-700 transition-colors flex items-center gap-1 text-xs font-medium"
        >
          <Music className="w-3.5 h-3.5" />
          <span className="hidden md:inline font-rounded">{tracks[currentTrack].name.split(' ')[0]}</span>
        </button>

        {isPlaying && (
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
          </span>
        )}
      </div>

      {showTooltip && (
        <div className="absolute right-0 top-11 w-60 bg-white border border-pink-200 rounded-2xl shadow-xl p-3 text-xs z-50 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-pink-100 font-semibold text-pink-800 font-rounded">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              Music Presets
            </span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-pink-400 hover:text-pink-600 font-bold"
            >
              ✕
            </button>
          </div>
          <p className="text-slate-500 mb-2 font-sans">
            Soft ambient melody synthesized live for Ayush:
          </p>
          <div className="space-y-1">
            {tracks.map((t, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentTrack(idx);
                  if (!isPlaying) setIsPlaying(true);
                  setShowTooltip(false);
                }}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-all flex items-center justify-between ${
                  currentTrack === idx
                    ? 'bg-pink-100/80 font-medium text-pink-700'
                    : 'hover:bg-pink-50 text-slate-600'
                }`}
              >
                <span>{t.name}</span>
                {currentTrack === idx && <span className="text-pink-500">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
