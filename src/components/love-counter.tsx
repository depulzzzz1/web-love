
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MessageSquare, Image as ImageIcon, Sparkles } from "lucide-react";

export function LoveCounter() {
  const [stats, setStats] = useState({
    days: 0,
    hours: 0,
    messages: 0,
    memories: 0
  });

  // Mock duration calculation
  useEffect(() => {
    const startDate = new Date("2022-06-15"); // Change this to your actual start date
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(diff / (1000 * 60 * 60));
      
      setStats({
        days,
        hours,
        messages: 14250, // Mock stats
        memories: 48
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const counterItems = [
    { label: "Days Together", value: stats.days, icon: Heart, color: "text-pink-rose" },
    { label: "Hours Shared", value: stats.hours, icon: Sparkles, color: "text-accent" },
    { label: "Messages Sent", value: stats.messages, icon: MessageSquare, color: "text-secondary" },
    { label: "Memories Created", value: stats.memories, icon: ImageIcon, color: "text-pink" },
  ];

  return (
    <section className="py-24 bg-cream/50 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {counterItems.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="glass border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className={`p-3 rounded-full bg-white/50 mb-4 ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <motion.span 
                    className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-1"
                  >
                    {item.value.toLocaleString()}
                  </motion.span>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    {item.label}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
