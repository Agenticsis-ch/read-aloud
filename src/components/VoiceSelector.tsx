import React from 'react';

interface Props {
  voices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  onSelect: (voice: SpeechSynthesisVoice | null) => void;
}

export const VoiceSelector: React.FC<Props> = ({ voices, selectedVoice, onSelect }) => {
  if (voices.length === 0) {
    return (
      <div>
        <label className="block text-[12px] text-[#A3A3A3] font-semibold uppercase tracking-wide mb-1.5">
          Voice
        </label>
        <select
          disabled
          className="w-full bg-[#141414] border border-[#262626] rounded-lg px-3 py-2 text-[14px] text-[#A3A3A3] opacity-50 cursor-not-allowed"
        >
          <option>No voices available</option>
        </select>
      </div>
    );
  }

  return (
    <div>
      <label className="block text-[12px] text-[#A3A3A3] font-semibold uppercase tracking-wide mb-1.5">
        Voice
      </label>
      <select
        value={selectedVoice?.name || ''}
        onChange={(e) => {
          const voice = voices.find((v) => v.name === e.target.value) || null;
          onSelect(voice);
        }}
        className="w-full bg-[#141414] border border-[#262626] rounded-lg px-3 py-2 text-[14px] text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] focus:border-transparent"
      >
        {voices.map((voice) => (
          <option key={voice.name} value={voice.name}>
            {voice.name} ({voice.lang})
          </option>
        ))}
      </select>
    </div>
  );
};
