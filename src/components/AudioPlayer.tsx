import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX, Volume2 } from 'lucide-react';
import { AUDIO_TRACK, SONG_TITLE, SONG_ARTIST } from '../data/weddingData';

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log('Autoplay blocked by browser policy:', err);
      });
    }
  }, [autoPlayTrigger]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log('Play failed:', err);
      });
    }
    setShowBadge(true);
    setTimeout(() => setShowBadge(false), 3500);
  };

  return (
    <div className="fixed top-5 right-5 z-40 flex items-center gap-2">
      <div className={`${showBadge ? 'flex' : 'hidden sm:flex'} items-center gap-2 px-3 py-1.5 rounded-full bg-[#0d3b2e]/95 text-[#e5c158] border border-[#d4af37]/50 shadow-xl text-xs font-semibold backdrop-blur-md transition-all duration-300`}>
        <Music className={`w-3.5 h-3.5 text-[#e5c158] ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
        <span>{SONG_ARTIST} - {SONG_TITLE}</span>
      </div>

      <audio ref={audioRef} src={AUDIO_TRACK} loop preload="auto" />
      <button
        onClick={togglePlay}
        title={isPlaying ? `Matikan Musik (${SONG_ARTIST} - ${SONG_TITLE})` : `Putar Musik (${SONG_ARTIST} - ${SONG_TITLE})`}
        className={`p-3 rounded-full shadow-xl border border-[#d4af37]/50 backdrop-blur-md transition-all duration-300 flex items-center justify-center cursor-pointer ${
          isPlaying
            ? 'bg-[#0d3b2e] text-[#e5c158] ring-2 ring-[#d4af37]/40'
            : 'bg-[#fdfbf7]/90 text-[#2c3e35] hover:bg-[#0d3b2e] hover:text-[#e5c158]'
        }`}
      >
        {isPlaying ? (
          <div className="flex items-center gap-1.5">
            <Volume2 className="w-5 h-5 animate-pulse" />
            <span className="flex items-end gap-0.5 h-4">
              <span className="w-0.5 bg-[#e5c158] animate-[bounce_1s_infinite_100ms] h-full" />
              <span className="w-0.5 bg-[#e5c158] animate-[bounce_1s_infinite_300ms] h-3" />
              <span className="w-0.5 bg-[#e5c158] animate-[bounce_1s_infinite_200ms] h-4" />
            </span>
          </div>
        ) : (
          <VolumeX className="w-5 h-5 text-gray-500" />
        )}
      </button>
    </div>
  );
};
