
import { LoadingScreen } from "@/components/loading-screen";
import { RomanticHero } from "@/components/romantic-hero";
import { LoveCounter } from "@/components/love-counter";
import { MemoryTimeline } from "@/components/memory-timeline";
import { ScrapbookGallery } from "@/components/scrapbook-gallery";
import { AuraMuse } from "@/components/aura-muse";
import { InteractivePlayground } from "@/components/interactive-playground";
import { SerenadePlayer } from "@/components/serenade-player";
import { SpecialMessage } from "@/components/special-message";
import { Heart } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream selection:bg-pink-rose selection:text-white">
      <LoadingScreen />
      
      {/* Navigation - Glassy and simple */}
      <nav className="fixed top-0 left-0 right-0 z-40 h-20 flex items-center justify-between px-6 md:px-12 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-pink-rose/10">
            <Heart className="w-6 h-6 text-pink-rose fill-pink-rose" />
          </div>
          <span className="text-2xl font-headline font-bold text-pink-rose tracking-tight">Amorette</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-foreground/60">
          <a href="#story" className="hover:text-pink-rose transition-colors">Our Story</a>
          <a href="#memories" className="hover:text-pink-rose transition-colors">Memories</a>
          <a href="#playground" className="hover:text-pink-rose transition-colors">Fun</a>
        </div>
      </nav>

      <RomanticHero />
      <LoveCounter />
      
      <section id="story">
        <MemoryTimeline />
      </section>
      
      <AuraMuse />
      
      <section id="memories">
        <ScrapbookGallery />
      </section>
      
      <section id="playground">
        <InteractivePlayground />
      </section>
      
      <SpecialMessage />
      
      <footer className="py-16 bg-white text-center border-t border-cream">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <Heart className="w-8 h-8 text-pink-rose fill-pink-rose animate-pulse" />
            <h3 className="text-xl font-headline font-bold">Made with ❤️</h3>
            <p className="text-muted-foreground max-w-md italic">
              "For the most special person in my life. You make the world a more beautiful place just by being in it."
            </p>
            <div className="mt-8 pt-8 border-t border-cream w-full max-w-xs text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground">
              © {new Date().getFullYear()} AMORETTE
            </div>
          </div>
        </div>
      </footer>

      <SerenadePlayer />
    </main>
  );
}
