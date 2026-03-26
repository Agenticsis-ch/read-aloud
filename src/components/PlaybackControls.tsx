import React, { useState, useCallback } from 'react';
import { Play, Pause, Square, Copy, Check } from 'lucide-react';

interface Props {
  isPlaying: boolean;
  isPaused: boolean;
  hasText: boolean;
  hasVoices: boolean;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  text: string;
}

export const PlaybackControls: React.FC<Props> = ({
  isPlaying,
  isPaused,
  hasText,
  hasVoices,
  onPlay,
  onPause,
  onResume,
  onStop,
  text,
}) => {
  const [copied, setCopied] = useState(false);
  const isActive = isPlaying || isPaused;

  const handlePlayPause = useCallback(() => {
    if (isPlaying) {
      onPause();
    } else if (isPaused) {
      onResume();
    } else {
      onPlay();
    }
  }, [isPlaying, isPaused, onPlay, onPause, onResume]);

  const handleCopy = useCallback(async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API not available
    }
  }, [text]);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handlePlayPause}
        disabled={!hasText || !hasVoices}
        className="flex items-center gap-2 px-5 py-2.5 bg-[#8b5cf6] hover:bg-[#7c3aed] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[14px] font-semibold rounded-lg transition-colors"
      >
        {isPlaying ? (
          <>
            <Pause size={16} />
            Pause
          </>
        ) : (
          <>
            <Play size={16} />
            {isPaused ? 'Resume' : 'Play'}
          </>
        )}
      </button>

      <button
        onClick={onStop}
        disabled={!isActive}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#262626] hover:bg-[#404040] disabled:opacity-50 disabled:cursor-not-allowed text-[#F5F5F5] text-[14px] font-medium rounded-lg transition-colors"
      >
        <Square size={16} />
        Stop
      </button>

      <button
        onClick={handleCopy}
        disabled={!hasText}
        className={`flex items-center gap-2 px-4 py-2.5 bg-[#262626] hover:bg-[#404040] disabled:opacity-50 disabled:cursor-not-allowed text-[14px] font-medium rounded-lg transition-colors ${
          copied ? 'text-[#84cc16]' : 'text-[#F5F5F5]'
        }`}
      >
        {copied ? (
          <>
            <Check size={16} />
            Copied!
          </>
        ) : (
          <>
            <Copy size={16} />
            Copy
          </>
        )}
      </button>
    </div>
  );
};
