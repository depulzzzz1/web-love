
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles, MessageCircleHeart } from "lucide-react";

export function RomanticHero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 px-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              fontSize: `${Math.random() * 20 + 20}px`
            }}
          >
            {i % 2 === 0 ? "❤️" : "💖"}
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center z-10 max-w-3xl"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-6"
        >
          <Heart className="w-16 h-16 text-pink-rose fill-pink-rose drop-shadow-[0_0_15px_rgba(255,94,138,0.5)]" />
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-headline font-bold text-foreground mb-6 leading-tight">
          For My Favorite Person <span className="text-pink-rose">❤️</span>
        </h1>
        
        <p className="text-xl md:text-2xl font-body text-muted-foreground mb-10 italic">
          "Every day with you is my favorite day."
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="rounded-full bg-pink-rose hover:bg-pink-rose/90 text-white px-8 h-14 text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 group"
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <MessageCircleHeart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Read Our Story
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full border-pink-rose text-pink-rose hover:bg-pink-rose/10 px-8 h-14 text-lg bg-white/50 backdrop-blur-sm"
            onClick={() => document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' })}
          >
            🌹 Special Message
          </Button>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10"
      >
        <div className="flex flex-col items-center gap-2 text-pink-rose opacity-60">
          <span className="text-xs font-bold tracking-widest uppercase">Scroll to explore our love</span>
          <div className="w-px h-12 bg-gradient-to-b from-pink-rose to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
