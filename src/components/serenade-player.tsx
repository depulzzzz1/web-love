
"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Music, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export function SerenadePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([70]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div
        layout
        className="glass p-4 rounded-3xl shadow-2xl flex items-center gap-4"
      >
        <div className="relative">
          <motion.div
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 rounded-full bg-pink-rose flex items-center justify-center text-white"
          >
            <Music className="w-6 h-6" />
          </motion.div>
          {isPlaying && (
            <div className="absolute -top-1 -right-1 flex gap-0.5">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [4, 12, 4] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }}
                  className="w-1 bg-white rounded-full"
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <span className="text-xs font-bold text-pink-rose uppercase tracking-widest">Serenade</span>
          <span className="text-sm font-medium">Romantic Whispers</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsPlaying(!isPlaying)}
            className="rounded-full hover:bg-pink-rose/10 text-pink-rose"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </Button>
          
          <div className="hidden md:flex items-center gap-2 w-24">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
