
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Star, Heart, Calendar, Coffee, MapPin, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const moments = [
  {
    title: "✨ First Meeting",
    date: "June 15, 2022",
    description: "The moment the world stopped for a second. We didn't know it then, but it was the start of everything.",
    icon: Star,
    color: "bg-pink-rose"
  },
  {
    title: "💬 First Chat",
    date: "June 16, 2022",
    description: "Endless hours of talking about everything and nothing. I never wanted our conversations to end.",
    icon: Coffee,
    color: "bg-accent"
  },
  {
    title: "🌹 First Date",
    date: "July 02, 2022",
    description: "The butterflies in my stomach were louder than the music in the restaurant. Perfect in every way.",
    icon: Calendar,
    color: "bg-secondary"
  },
  {
    title: "❤️ Became a Couple",
    date: "August 20, 2022",
    description: "The day I finally realized I couldn't imagine a future without you by my side.",
    icon: Heart,
    color: "bg-pink-rose"
  },
  {
    title: "🎂 Special Memories",
    date: "Our First Trip",
    description: "Traveling the world together, one step at a time. Each city was better because you were there.",
    icon: MapPin,
    color: "bg-accent"
  },
  {
    title: "💍 Future Dreams",
    date: "To Infinity & Beyond",
    description: "Building our castle in the clouds and making it real, day by day. I love you.",
    icon: Rocket,
    color: "bg-secondary"
  }
];

export function MemoryTimeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(lineRef.current, {
        height: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className="py-24 relative overflow-hidden bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-headline font-bold mb-4"
          >
            Our Magic Story
          </motion.h2>
          <p className="text-muted-foreground italic">Every chapter with you is my favorite.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-pink/10 rounded-full hidden md:block" />
          <div ref={lineRef} className="absolute left-1/2 -translate-x-1/2 top-0 w-1 bg-pink-rose rounded-full hidden md:block shadow-[0_0_10px_rgba(255,94,138,0.5)]" />

          <div className="space-y-12">
            {moments.map((moment, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                <div className="flex-1 w-full md:w-1/2">
                  <motion.div
                    initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="glass p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow relative"
                  >
                    <div className="absolute -top-3 left-8 px-4 py-1 rounded-full bg-pink-rose text-white text-xs font-bold uppercase tracking-widest shadow-lg">
                      {moment.date}
                    </div>
                    <div className="flex items-center gap-4 mb-4 mt-2">
                      <div className={`p-3 rounded-2xl ${moment.color} text-white`}>
                        <moment.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-headline font-bold">{moment.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {moment.description}
                    </p>
                  </motion.div>
                </div>
                
                <div className="relative z-10">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className="w-10 h-10 rounded-full bg-pink-rose border-4 border-white shadow-xl flex items-center justify-center text-white"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                  </motion.div>
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
