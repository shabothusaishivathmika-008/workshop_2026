import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(console.error);
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-[400px] glass-panel p-6 border-b-8 border-b-[#ff00ff] border-t-2 border-[#ff00ff] border-l-2 border-r-2 relative overflow-hidden group">
      {/* Background Glow */}
      <div 
        className="absolute inset-0 opacity-20 transition-colors duration-500" 
        style={{ backgroundColor: currentTrack.color }} 
      />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      <div className="flex items-center gap-4 relative z-10">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 overflow-hidden flex-shrink-0 border-2 border-[#ff00ff] glitch-box"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover filter contrast-150 saturate-200"
          />
        </motion.div>

        <div className="flex-1 min-w-0">
          <h3 
            key={currentTrack.title}
            className="text-lg font-bold truncate uppercase font-mono glitch-text"
            data-text={currentTrack.title}
            style={{ color: currentTrack.color }}
          >
            {currentTrack.title}
          </h3>
          <p className="text-white/80 text-xs truncate uppercase font-mono mt-1 glitch-box">{currentTrack.artist}</p>
          <div className="mt-4 flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-white/50 glitch-box" />
            <div className="flex-1 h-3 bg-black border border-[#ff00ff]/30 overflow-hidden relative">
              <div 
                className="absolute top-0 left-0 h-full bg-[#ff00ff]" 
                style={{ width: `${progress}%`, transition: 'width 0.1s linear' }} 
              />
              <div 
                className="absolute top-0 left-0 w-full h-full opacity-30" 
                style={{ 
                  backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, #000 2px, #000 4px)'
                }} 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6 relative z-10">
        <button onClick={prevTrack} className="text-white/70 hover:text-[#ff00ff] hover:scale-110 active:scale-95 transition-all glitch-box">
          <SkipBack className="w-8 h-8" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-12 bg-black border-2 border-[#ff00ff] flex items-center justify-center hover:bg-[#ff00ff] hover:text-black hover:scale-105 active:scale-95 transition-all group glitch-box"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-[#ff00ff] fill-current group-hover:text-black" />
          ) : (
            <Play className="w-6 h-6 text-[#ff00ff] fill-current group-hover:text-black pl-1" />
          )}
        </button>

        <button onClick={nextTrack} className="text-white/70 hover:text-[#ff00ff] hover:scale-110 active:scale-95 transition-all glitch-box">
          <SkipForward className="w-8 h-8" />
        </button>
      </div>

      <div className="mt-6 flex justify-between items-center text-[10px] text-[#ff00ff] font-mono tracking-widest uppercase glitch-box border-t border-[#ff00ff]/30 pt-2">
        <span className="flex items-center gap-1 animate-pulse"><Music className="w-3 h-3" /> AUDIO_LINK</span>
        <span>AMP V2.4</span>
      </div>
    </div>
  );
}
