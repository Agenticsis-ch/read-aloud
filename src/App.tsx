import React, { useState, useCallback, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { Header } from './components/Header';
import { DataNotice } from './components/DataNotice';
import { FooterCTA } from './components/FooterCTA';
import { EmptyState } from './components/EmptyState';
import { TextInput } from './components/TextInput';
import { TextDisplay } from './components/TextDisplay';
import { PlaybackControls } from './components/PlaybackControls';
import { VoiceSelector } from './components/VoiceSelector';
import { SpeedControl } from './components/SpeedControl';

const App: React.FC = () => {
  const [text, setText] = useState('');
  const [speed, setSpeed] = useLocalStorage('agenticsis_read_aloud_speed', 1.0);
  const [selectedVoiceName, setSelectedVoiceName] = useLocalStorage<string | null>(
    'agenticsis_read_aloud_voice',
    null
  );

  const {
    isSupported,
    isPlaying,
    isPaused,
    voices,
    currentCharIndex,
    speak,
    pause,
    resume,
    stop,
  } = useSpeechSynthesis();

  // Resolve selected voice from stored name
  const selectedVoice = voices.find((v) => v.name === selectedVoiceName) || voices[0] || null;

  // When voices load and none is selected, pick the default
  useEffect(() => {
    if (voices.length > 0 && !selectedVoiceName) {
      const browserLang = navigator.language;
      const match = voices.find((v) => v.lang.startsWith(browserLang.split('-')[0]));
      setSelectedVoiceName((match || voices[0]).name);
    }
  }, [voices, selectedVoiceName, setSelectedVoiceName]);

  const handleVoiceSelect = useCallback(
    (voice: SpeechSynthesisVoice | null) => {
      setSelectedVoiceName(voice?.name || null);
    },
    [setSelectedVoiceName]
  );

  const handlePlay = useCallback(() => {
    speak(text, selectedVoice, speed);
  }, [speak, text, selectedVoice, speed]);

  // Stop playback when text changes
  const handleTextChange = useCallback(
    (newText: string) => {
      if (isPlaying || isPaused) {
        stop();
      }
      setText(newText);
    },
    [isPlaying, isPaused, stop]
  );

  const hasText = text.trim().length > 0;
  const isActive = isPlaying || isPaused;

  return (
    <div className="h-full flex flex-col">
      <Header isSupported={isSupported} />
      <DataNotice />

      <main className="flex-1 flex pt-14 pb-12 min-h-0 overflow-hidden">
        <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
          {/* Input panel */}
          <div className="flex flex-col p-4 lg:w-[40%] lg:flex-shrink-0 lg:border-r lg:border-[#262626] min-h-[200px] lg:min-h-0">
            <TextInput text={text} onChange={handleTextChange} />
          </div>

          {/* Playback panel */}
          <div className="flex-1 flex flex-col p-4 min-h-0 overflow-hidden gap-4">
            {!hasText ? (
              <EmptyState isSupported={isSupported} />
            ) : (
              <>
                {/* Controls */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <VoiceSelector
                      voices={voices}
                      selectedVoice={selectedVoice}
                      onSelect={handleVoiceSelect}
                    />
                  </div>
                  <div className="flex-1">
                    <SpeedControl speed={speed} onChange={setSpeed} />
                  </div>
                </div>

                <PlaybackControls
                  isPlaying={isPlaying}
                  isPaused={isPaused}
                  hasText={hasText}
                  hasVoices={voices.length > 0}
                  onPlay={handlePlay}
                  onPause={pause}
                  onResume={resume}
                  onStop={stop}
                  text={text}
                />

                <TextDisplay
                  text={text}
                  currentCharIndex={currentCharIndex}
                  isActive={isActive}
                />
              </>
            )}
          </div>
        </div>
      </main>

      <FooterCTA />
    </div>
  );
};

export default App;
