/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Trophy, Activity, Zap } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans flex flex-col p-6 md:p-12 selection:bg-cyan-glow selection:text-black">
      {/* Header Section */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-between items-baseline mb-12 border-b border-white/5 pb-8"
      >
        <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter leading-none select-none">
          SYNTH<span className="text-cyan-glow neon-drop-cyan">SNAKE</span>
        </h1>
        <div className="text-right hidden md:block">
          <div className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-1">System Status</div>
          <div className="flex items-center justify-end gap-2">
            <div className="w-2 h-2 rounded-full bg-green-glow animate-pulse"></div>
            <span className="font-mono text-xs text-green-glow">AUDIO_VISUAL_SYNC_OK</span>
          </div>
        </div>
      </motion.header>

      {/* Main Interface Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-grow">
        
        {/* Left Column: Playlist */}
        <section className="lg:col-span-3 flex flex-col gap-8 order-2 lg:order-1">
          <div className="border-l-2 border-gray-800 pl-6 py-2">
            <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-bold">Playlist // AI_GEN</h2>
            <MusicPlayer />
          </div>
          
          <div className="mt-auto hidden lg:block">
            <div className="bg-white/5 border border-white/10 p-6 rounded-sm">
              <div className="text-[10px] text-gray-500 uppercase mb-3 font-bold tracking-widest">Master Volume</div>
              <div className="h-1 bg-gray-800 rounded-full w-full overflow-hidden">
                <div className="h-full bg-cyan-glow w-[75%] shadow-[0_0_10px_#0ff]"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Center Column: Game Window */}
        <section className="lg:col-span-6 flex flex-col items-center order-1 lg:order-2">
          <div className="relative p-1 bg-gradient-to-br from-cyan-glow to-magenta-glow rounded-sm shadow-[0_0_60px_rgba(0,255,255,0.15)] w-full max-w-[500px]">
             <SnakeGame onScoreUpdate={handleScoreUpdate} />
          </div>
        </section>

        {/* Right Column: Stats & Meta */}
        <section className="lg:col-span-3 flex flex-col justify-between order-3">
          <div>
            <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-bold">Session Stats</h2>
            <div className="space-y-12">
              <motion.div
                key={score}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
              >
                <div className="text-7xl md:text-8xl font-black leading-none tracking-tighter tabular-nums">{score.toLocaleString()}</div>
                <div className="text-[10px] uppercase text-magenta-glow font-bold tracking-[0.2em] mt-3">Current Score</div>
              </motion.div>
              
              <div>
                <div className="text-5xl md:text-6xl font-black leading-none tracking-tighter text-gray-700 tabular-nums">{highScore.toLocaleString()}</div>
                <div className="text-[10px] uppercase text-gray-600 font-bold tracking-[0.2em] mt-2">High Score Record</div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 mt-12 lg:mt-0">
            <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-4 font-mono font-bold">Game Logic Processor</div>
            <div className="grid grid-cols-4 gap-1">
              <div className="h-8 bg-cyan-glow opacity-20"></div>
              <div className="h-8 bg-cyan-glow opacity-40"></div>
              <div className="h-8 bg-cyan-glow opacity-10"></div>
              <div className="h-8 bg-cyan-glow opacity-60"></div>
              <div className="h-8 bg-magenta-glow opacity-30"></div>
              <div className="h-8 bg-magenta-glow opacity-10"></div>
              <div className="h-8 bg-magenta-glow opacity-50"></div>
              <div className="h-8 bg-magenta-glow opacity-20"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Nav Micro Labels */}
      <footer className="flex flex-col md:flex-row justify-between items-center md:items-end mt-12 pt-6 border-t border-white/5 gap-4">
        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-tight">
          LATENCY: 14MS // BUF: 256KB // SRC: AI_GENERATED_LOCAL // CLOCK: {new Date().toLocaleTimeString()}
        </div>
        <div className="text-[10px] font-mono text-gray-600 tracking-widest">
          ©2026 NEON_SYNTH_SYSTEMS_INTL
        </div>
      </footer>
    </div>
  );
}

