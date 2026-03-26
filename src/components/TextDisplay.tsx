import React, { useRef, useEffect, useMemo } from 'react';

interface WordSpan {
  word: string;
  start: number;
  end: number;
}

function tokenize(text: string): WordSpan[] {
  const spans: WordSpan[] = [];
  const regex = /\S+/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    spans.push({
      word: match[0],
      start: match.index,
      end: match.index + match[0].length,
    });
  }
  return spans;
}

interface Props {
  text: string;
  currentCharIndex: number;
  isActive: boolean;
}

export const TextDisplay: React.FC<Props> = ({ text, currentCharIndex, isActive }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const words = useMemo(() => tokenize(text), [text]);

  // Find which word is currently being spoken
  const activeWordIndex = useMemo(() => {
    if (!isActive || currentCharIndex < 0) return -1;
    for (let i = words.length - 1; i >= 0; i--) {
      if (currentCharIndex >= words[i].start) return i;
    }
    return -1;
  }, [words, currentCharIndex, isActive]);

  // Auto-scroll to highlighted word
  useEffect(() => {
    if (highlightRef.current) {
      highlightRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeWordIndex]);

  // Render text with whitespace preserved between words
  const rendered: React.ReactNode[] = [];
  let lastEnd = 0;

  words.forEach((w, i) => {
    // Add whitespace/newlines between words
    if (w.start > lastEnd) {
      const gap = text.slice(lastEnd, w.start);
      rendered.push(
        <span key={`gap-${i}`}>
          {gap.split('\n').map((part, j, arr) => (
            <React.Fragment key={j}>
              {part}
              {j < arr.length - 1 && <br />}
            </React.Fragment>
          ))}
        </span>
      );
    }

    const isHighlighted = i === activeWordIndex;
    rendered.push(
      <span
        key={`word-${i}`}
        ref={isHighlighted ? highlightRef : undefined}
        className={
          isHighlighted
            ? 'bg-[#8b5cf6]/30 rounded px-0.5 transition-colors duration-100'
            : 'transition-colors duration-100'
        }
      >
        {w.word}
      </span>
    );

    lastEnd = w.end;
  });

  // Trailing whitespace
  if (lastEnd < text.length) {
    rendered.push(<span key="trail">{text.slice(lastEnd)}</span>);
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 bg-[#141414] border border-[#262626] rounded-lg p-4 overflow-y-auto text-[16px] leading-relaxed text-[#F5F5F5] whitespace-pre-wrap"
    >
      {rendered}
    </div>
  );
};
