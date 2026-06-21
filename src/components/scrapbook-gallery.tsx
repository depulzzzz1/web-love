
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Camera, Heart } from "lucide-react";

export function ScrapbookGallery() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-cream text-pink-rose text-sm font-bold mb-4">
            <Camera className="w-4 h-4" />
            Polaroid Scrapbook
          </div>
          <h2 className="text-4xl font-headline font-bold">Captured Moments</h2>
          <p className="text-muted-foreground mt-2 italic">A tiny piece of our infinity.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {PlaceHolderImages.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, rotate: idx % 2 === 0 ? -5 : 5, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ 
                rotate: 0, 
                scale: 1.05, 
                zIndex: 20,
                transition: { type: "spring", stiffness: 300 }
              }}
              viewport={{ once: true }}
              className="relative"
            >
              <Dialog>
                <DialogTrigger asChild>
                  <div className="bg-white p-4 pb-12 shadow-2xl cursor-pointer group">
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                      <Image
                        src={img.imageUrl}
                        alt={img.description}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={img.imageHint}
                      />
                      <div className="absolute inset-0 bg-pink-rose/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Heart className="w-12 h-12 text-white fill-white" />
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <p className="font-['Dancing_Script'] text-xl text-pink-rose">
                        {img.description}
                      </p>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0">
                  <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden">
                    <Image
                      src={img.imageUrl}
                      alt={img.description}
                      fill
                      className="object-contain"
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
