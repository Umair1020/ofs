import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoBackgroundProps {
  videoSrc?: string;
  posterSrc?: string;
}

const VideoBackground = ({ 
  videoSrc = "https://assets.mixkit.co/videos/preview/mixkit-gamer-playing-in-a-dark-room-50952-large.mp4",
  posterSrc 
}: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    // Auto-hide controls after 3 seconds
    const timer = setTimeout(() => setShowControls(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      {/* Video Element */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster={posterSrc}
        className="absolute inset-0 w-full h-full object-cover"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-background/70" />

      {/* Neon Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/10 via-transparent to-neon-magenta/10" />

      {/* Video Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-8 right-8 z-50 flex items-center gap-3"
            onMouseEnter={() => setShowControls(true)}
          >
            <button
              onClick={togglePlay}
              className="p-3 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full hover:border-primary/50 hover:bg-card transition-all duration-300 group"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              ) : (
                <Play className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </button>
            <button
              onClick={toggleMute}
              className="p-3 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full hover:border-primary/50 hover:bg-card transition-all duration-300 group"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              ) : (
                <Volume2 className="w-5 h-5 text-primary transition-colors" />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unmute Prompt (shown when muted) */}
      {isMuted && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={toggleMute}
          className="absolute bottom-8 left-8 z-50 px-4 py-2 bg-primary/20 backdrop-blur-sm border border-primary/50 rounded-full flex items-center gap-2 hover:bg-primary/30 transition-all duration-300"
        >
          <VolumeX className="w-4 h-4 text-primary" />
          <span className="text-sm font-orbitron text-primary">Click to unmute</span>
        </motion.button>
      )}
    </>
  );
};

export default VideoBackground;
