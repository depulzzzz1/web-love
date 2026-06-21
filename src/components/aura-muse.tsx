
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { generateLoveMessages } from "@/ai/flows/generate-love-messages-with-ai";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Heart, RefreshCw, Send, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export function AuraMuse() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ loveNote: string; reasonsWhyILoveYou: string[] } | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!input.trim()) {
      toast({ title: "Please share a memory", description: "Anything small counts!", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const data = await generateLoveMessages({ sharedMemories: input });
      setResult(data);
    } catch (error) {
      toast({ title: "Failed to spark love", description: "Our magic is a bit low right now.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-cream/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="inline-block p-4 rounded-full bg-pink-rose/10 mb-4"
          >
            <Sparkles className="w-10 h-10 text-pink-rose" />
          </motion.div>
          <h2 className="text-4xl font-headline font-bold mb-2">Aura Muse</h2>
          <p className="text-muted-foreground">Share a memory, and let the magic craft a love note for us.</p>
        </div>

        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl shadow-2xl space-y-4">
            <Textarea
              placeholder="Tell me about a favorite day, a funny moment, or just why you're thinking of them..."
              className="min-h-[120px] bg-white/50 border-pink/20 text-lg focus:ring-pink-rose"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button 
              size="lg"
              disabled={loading}
              onClick={handleGenerate}
              className="w-full h-14 rounded-2xl bg-pink-rose text-white hover:bg-pink-rose/90 text-lg gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
              {loading ? "Generating Magic..." : "Spark a Love Note"}
            </Button>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <Card className="glass border-pink-rose/20 rounded-3xl overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-2 mb-4 text-pink-rose font-bold">
                      <Heart className="w-5 h-5 fill-pink-rose" />
                      <span>Heartfelt Note</span>
                    </div>
                    <p className="text-xl font-body italic leading-relaxed text-foreground/80 font-['Dancing_Script'] whitespace-pre-wrap">
                      {result.loveNote}
                    </p>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-4">
                  {result.reasonsWhyILoveYou.map((reason, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass p-4 rounded-2xl border-l-4 border-l-pink-rose flex items-center gap-3"
                    >
                      <Sparkles className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-sm font-medium">{reason}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
