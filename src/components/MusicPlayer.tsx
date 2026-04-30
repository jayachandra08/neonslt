import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Cyber City",
    artist: "AI Soundscape",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Neon Pulse",
    artist: "Synth Machine",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Digital Rain",
    artist: "Cloud Processor",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=300&auto=format&fit=crop"
  }
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);

  return (
    <div className="flex flex-col gap-8 w-full max-w-md">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleNext}
      />
      
      <div className="space-y-6">
        {DUMMY_TRACKS.map((track, index) => {
          const isActive = index === currentTrackIndex;
          return (
            <motion.div 
              key={track.id}
              onClick={() => {
                if (isActive) setIsPlaying(!isPlaying);
                else {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }
              }}
              className={`group cursor-pointer transition-all ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}
            >
              <div className={`text-xs font-mono mb-1 tracking-tighter ${isActive ? 'text-magenta-glow font-bold' : 'text-gray-600'}`}>
                {index.toString().padStart(2, '0')} // {isActive ? (isPlaying ? 'ACTIVE' : 'PAUSED') : 'IDLE'}
              </div>
              <div className="text-2xl font-black italic tracking-tight leading-tight uppercase group-hover:text-cyan-glow transition-colors">
                {track.title.replace(' ', '_')}
              </div>
              <div className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-widest font-mono">
                BPM: {120 + index * 4} | KEY: {['C#min', 'F#maj', 'Amin'][index]} | {track.artist}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-6 pt-4">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
        >
          {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>
        <button 
          onClick={handleNext}
          className="p-4 rounded-full border border-gray-800 hover:border-cyan-glow text-gray-500 hover:text-cyan-glow transition-all"
        >
          <SkipForward size={24} />
        </button>
      </div>
    </div>
  );
}

