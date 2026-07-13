import { useState, useEffect, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';

export const UIOverlay = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioInitialized = useRef(false);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Prevent audio re-creation on re-renders
    if (audioInitialized.current) return;

    // Ambient space music
    // We changed this to a local file because Pixabay now blocks direct hotlinking (403 Forbidden).
    // Please place any mp3 file named "ambient.mp3" in your public/ folder.
    const audio = new Audio('/ambient.mp3');
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;
    audioInitialized.current = true;

    // Attempt autoplay immediately when component mounts (after opening sequence)
    const attemptAutoplay = () => {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay blocked by browser - will play on first interaction
          console.log('Autoplay blocked, waiting for user interaction');
        });
    };

    // Try autoplay immediately
    attemptAutoplay();

    // Retry autoplay after opening sequence completes (~7 seconds)
    // Browsers are more likely to allow autoplay after a delay
    setTimeout(() => {
      if (!isPlaying) {
        attemptAutoplay();
      }
    }, 7000);

    // Fallback: play on first user interaction if autoplay was blocked
    const handleFirstInteraction = () => {
      if (!isPlaying) {
        audio.play()
          .then(() => setIsPlaying(true))
          .catch(console.error);
      }
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('scroll', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);

    return () => {
      audio.pause();
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('scroll', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <>
      {/* Floating Music Controls */}
      <div className="fixed bottom-8 left-8 z-50 flex items-center gap-1 p-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full transition-all duration-500 hover:bg-white/10">
        <button 
          onClick={togglePlay}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-1" />}
        </button>
        
        <div className="w-[1px] h-4 bg-white/10" />
        
        <button 
          onClick={toggleMute}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <div className="w-[1px] h-4 bg-white/10" />

        <button 
          onClick={toggleFullscreen}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
        </button>
      </div>

      {/* Thin Scroll Progress */}
      <div className="fixed inset-y-0 right-0 w-1 bg-transparent z-50">
        <motion.div 
          className="w-full h-full bg-white/30 origin-top"
          style={{ scaleY: scrollYProgress }}
        />
      </div>
    </>
  );
};
