import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create an audio instance for ambient sound
    // Using a reliable royalty-free ambient sound from freesound/pixabay or similar
    // Placeholder audio source:
    audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2022/02/07/audio_c6bf888463.mp3?filename=dark-ambient-116035.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.2; // Keep it subtle

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      onClick={togglePlay}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full glass-portal flex items-center justify-center text-parchment hover:text-gold hover:border-gold/50 transition-colors duration-300 cursor-pointer"
      aria-label="Toggle ambient sound"
    >
      {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 opacity-50" />}
    </motion.button>
  );
}
