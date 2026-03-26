import React from 'react';
import { Volume2, AlertTriangle } from 'lucide-react';

interface Props {
  isSupported: boolean;
}

export const EmptyState: React.FC<Props> = ({ isSupported }) => {
  if (!isSupported) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-6 py-12">
        <div className="w-16 h-16 rounded-2xl bg-[#ef4444]/10 flex items-center justify-center mb-6">
          <AlertTriangle size={32} className="text-[#ef4444]" />
        </div>
        <h2 className="text-[22px] font-bold text-[#F5F5F5] mb-2">
          Speech not supported
        </h2>
        <p className="text-[14px] text-[#A3A3A3] max-w-md">
          Your browser does not support text-to-speech. Try Chrome, Edge, or Safari.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6 py-12">
      <div className="w-16 h-16 rounded-2xl bg-[#8b5cf6]/10 flex items-center justify-center mb-6">
        <Volume2 size={32} className="text-[#8b5cf6]" />
      </div>
      <h2 className="text-[22px] font-bold text-[#F5F5F5] mb-2">
        Read any text aloud
      </h2>
      <p className="text-[14px] text-[#A3A3A3] max-w-md">
        Paste or type text on the left, then press Play. Words highlight as they are spoken.
      </p>
    </div>
  );
};
