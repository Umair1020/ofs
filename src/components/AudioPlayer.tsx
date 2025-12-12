import { useState, useRef, useEffect } from 'react';
import { Music, Music2, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioPlayerProps {
  audioSrc?: string;
  autoPlay?: boolean;
}

const AudioPlayer = ({ 
  audioSrc = "/assets/audio/bg-music.mp3",
  autoPlay = false 
}: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.3);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          // Autoplay was prevented
          console.log('Audio autoplay prevented');
        });
        setIsMuted(false);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="auto"
      />

      {/* Floating Music Button */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="fixed top-24 right-4 z-50"
      >
        <div className="relative">
          <button
            onClick={() => setShowPlayer(!showPlayer)}
            className={`p-3 rounded-full backdrop-blur-sm border transition-all duration-300 ${
              isPlaying 
                ? 'bg-primary/20 border-primary/50 shadow-[0_0_15px_hsl(var(--primary)/0.3)]' 
                : 'bg-card/80 border-border/50 hover:border-primary/50'
            }`}
            aria-label="Toggle music player"
          >
            {isPlaying ? (
              <Music2 className="w-5 h-5 text-primary animate-pulse" />
            ) : (
              <Music className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            )}
          </button>

          {/* Expanded Player */}
          <AnimatePresence>
            {showPlayer && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                className="absolute top-14 right-0 p-4 bg-card/90 backdrop-blur-xl border border-border/50 rounded-xl shadow-xl min-w-[200px]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-orbitron text-muted-foreground uppercase tracking-wider">
                    Background Music
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <button
                    onClick={togglePlay}
                    className={`px-4 py-2 rounded-lg font-orbitron text-xs uppercase tracking-wider transition-all ${
                      isPlaying
                        ? 'bg-neon-magenta/20 text-neon-magenta border border-neon-magenta/30'
                        : 'bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30'
                    }`}
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-primary" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Vol</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="flex-1 h-1 bg-secondary rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
};

export default AudioPlayer;
