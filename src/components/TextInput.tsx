import React from 'react';
import { X } from 'lucide-react';

interface Props {
  text: string;
  onChange: (text: string) => void;
}

export const TextInput: React.FC<Props> = ({ text, onChange }) => {
  const charCount = text.length;

  return (
    <div className="flex flex-col h-full">
      <textarea
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste or type your text here..."
        className="flex-1 w-full bg-[#141414] border border-[#262626] rounded-lg p-4 text-[14px] text-[#F5F5F5] placeholder-[#A3A3A3]/50 resize-none focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] focus:border-transparent"
      />
      <div className="flex items-center justify-between mt-2 px-1">
        <span className="text-[12px] text-[#A3A3A3]">
          {charCount > 0 ? `${charCount.toLocaleString()} characters` : '\u00A0'}
        </span>
        {charCount > 0 && (
          <button
            onClick={() => onChange('')}
            className="text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors p-1 rounded"
            aria-label="Clear text"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
};
