
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Flower2, Heart, Star, Baby } from "lucide-react";

type Toy = {
  id: number;
  Icon: any;
  label: string;
  color: string;
};

const TOYS: Toy[] = [
  { id: 1, Icon: Baby, label: "Teddy", color: "text-amber-500" },
  { id: 2, Icon: Flower2, label: "Flower", color: "text-pink-rose" },
  { id: 3, Icon: Heart, label: "Love", color: "text-red-500" },
  { id: 4, Icon: Star, label: "Magic", color: "text-yellow-400" },
];

export function InteractivePlayground() {
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleClick = (e: React.MouseEvent, id: number) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newBurst = { id: Date.now(), x, y };
    setBursts((prev) => [...prev, newBurst]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== newBurst.id));
    }, 1000);
  };

  return (
    <section className="py-24 bg-cream/20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-headline font-bold mb-12">Emotional Playground</h2>
        <p className="text-muted-foreground mb-16 italic">A little touch of magic for you.</p>

        <div className="flex flex-wrap justify-center gap-12">
          {TOYS.map((toy) => (
            <div key={toy.id} className="relative">
              <motion.button
                whileHover={{ scale: 1.2, rotate: [0, 10, -10, 0] }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => handleClick(e, toy.id)}
                className={`p-10 rounded-full bg-white shadow-xl hover:shadow-2xl transition-all relative ${toy.color}`}
              >
                <toy.Icon className="w-12 h-12" />
                <AnimatePresence>
                  {bursts.map((burst) => (
                    <motion.div
                      key={burst.id}
                      initial={{ opacity: 1, scale: 0 }}
                      animate={{ opacity: 0, scale: 2 }}
                      className="absolute inset-0 pointer-events-none flex items-center justify-center"
                    >
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute text-accent"
                          initial={{ x: 0, y: 0 }}
                          animate={{ 
                            x: Math.cos(i * 45 * (Math.PI / 180)) * 60,
                            y: Math.sin(i * 45 * (Math.PI / 180)) * 60,
                          }}
                        >
                          <Sparkles className="w-4 h-4" />
                        </motion.div>
                      ))}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.button>
              <p className="mt-4 font-bold text-muted-foreground uppercase tracking-widest text-xs">
                {toy.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
