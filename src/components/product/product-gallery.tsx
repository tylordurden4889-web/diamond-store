"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [hover, setHover] = useState({ x: 50, y: 50 });
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setHover({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[80px_1fr] gap-4">
        <div className="hidden lg:flex flex-col gap-3 max-h-[700px] overflow-y-auto">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "aspect-[4/5] overflow-hidden bg-secondary",
                active === i ? "ring-1 ring-foreground" : "opacity-70 hover:opacity-100",
              )}
            >
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        <div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={() => setHover({ x: 50, y: 50 })}
          className="relative aspect-[4/5] bg-secondary overflow-hidden group cursor-zoom-in"
          onClick={() => setZoomOpen(true)}
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={active}
              src={images[active]}
              alt={name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-200 group-hover:scale-110"
              style={{ transformOrigin: `${hover.x}% ${hover.y}%` }}
            />
          </AnimatePresence>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setZoomOpen(true);
            }}
            className="absolute top-4 right-4 h-9 w-9 bg-background/80 backdrop-blur flex items-center justify-center hover:bg-background"
            aria-label="Zoom"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-1.5 lg:hidden">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(i);
                }}
                className={cn("h-1 transition-all", active === i ? "w-8 bg-white" : "w-4 bg-white/50")}
              />
            ))}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) => (i - 1 + images.length) % images.length);
            }}
            aria-label="Previous"
            className="lg:hidden absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 bg-background/80 flex items-center justify-center"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) => (i + 1) % images.length);
            }}
            aria-label="Next"
            className="lg:hidden absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 bg-background/80 flex items-center justify-center"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4"
            onClick={() => setZoomOpen(false)}
          >
            <button
              onClick={() => setZoomOpen(false)}
              aria-label="Close"
              className="absolute top-5 right-5 text-white"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={images[active]}
              alt={name}
              className="max-h-[92vh] max-w-[92vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
