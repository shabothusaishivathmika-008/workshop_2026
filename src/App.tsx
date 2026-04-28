/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Skull, Cpu } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative p-6 font-sans">
      {/* Background HUD Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-10 left-10 opacity-60 flex flex-col gap-2 font-mono glitch-box text-[#00f2ff]">
          <div className="text-xs whitespace-nowrap">SYS.ERR: 0x000F7A</div>
          <div className="text-xs whitespace-nowrap">GRID.SYNC: CORRUPTED</div>
          <div className="text-xs whitespace-nowrap">NEURAL_LINK: UNSTABLE</div>
        </div>
        <div className="absolute bottom-10 right-10 opacity-60 flex flex-col items-end gap-2 text-right font-mono text-[#ff00ff]">
          <div className="text-xs">LATENCY: ERR_MS</div>
          <div className="text-xs underline cursor-pointer pointer-events-auto glitch-box">DEBUG_MODE</div>
        </div>
        
        {/* Floating Background Shapes */}
        <motion.div 
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-20 w-px h-64 bg-[#00f2ff]/30 glitch-box"
        />
        <motion.div 
          animate={{ x: [-5, 5, -2, 2, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-64 h-px bg-[#ff00ff]/30 glitch-box"
        />
      </div>

      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-10 z-10"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <Skull className="w-8 h-8 text-[#00f2ff] drop-shadow-[2px_0_0_#ff00ff] glitch-box" />
          <h1 className="text-4xl md:text-6xl font-mono text-white uppercase glitch-text" data-text="NEON SLITHER">
            NEON SLITHER
          </h1>
          <Cpu className="w-8 h-8 text-[#ff00ff] drop-shadow-[2px_0_0_#00f2ff] glitch-box" />
        </div>
        <p className="text-[#00f2ff] uppercase tracking-[0.4em] font-mono text-xs font-bold glitch-box">
          FATAL ERROR IN SECTOR 7
        </p>
      </motion.header>

      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 z-10 w-full max-w-6xl justify-center">
        {/* Left Side: Game Info or Stats */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden xl:flex flex-col gap-6 w-64 uppercase font-mono"
        >
          <div className="glass-panel p-4 border-l-8 border-l-[#00f2ff]">
            <h4 className="text-sm text-[#ff00ff] mb-4 border-b-2 border-[#ff00ff]/30 pb-2">Directive Logs</h4>
            <ul className="text-xs space-y-3 text-white/80">
              <li className="glitch-box hover:text-[#00f2ff] transition-colors">{'>'} SURVIVE GRID.</li>
              <li className="glitch-box hover:text-[#ff00ff] transition-colors" style={{ animationDelay: '0.1s' }}>{'>'} CONSUME DATA.</li>
              <li className="glitch-box hover:text-[#00f2ff] transition-colors" style={{ animationDelay: '0.2s' }}>{'>'} OVERCLOCK SPEED.</li>
              <li className="glitch-box text-red-500" style={{ animationDelay: '0.3s' }}>{'>'} DO NOT CRASH.</li>
            </ul>
          </div>
          
          <div className="glass-panel p-4 border-l-8 border-l-[#ff00ff]">
            <h4 className="text-sm text-[#00f2ff] mb-2 border-b-2 border-[#00f2ff]/30 pb-2">Audio Uplink</h4>
            <div className="text-xs text-white pb-2 pt-2 glitch-box">
              [ ENCRYPTED SIGNAL ]
            </div>
          </div>
        </motion.div>

        {/* Center: The Game */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full flex justify-center lg:w-auto"
        >
          <MusicPlayer />
        </motion.div>
      </div>

      {/* Footer Branding */}
      <footer className="absolute bottom-8 text-center w-full opacity-60 text-xs tracking-[0.5em] font-mono text-[#00f2ff]">
        © 2084 ARCHIVE_ZERO // NO SIGNAL
      </footer>
    </main>
  );
}
