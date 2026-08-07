"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Reveal from "./Reveal";
import type { CraftImage } from "@/content/types";

interface CraftGalleryProps {
  images: CraftImage[];
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
}

export default function CraftGallery({ images, closeLabel, prevLabel, nextLabel }: CraftGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(() => setActiveIndex((i) => (i === null ? null : (i + 1) % images.length)), [images.length]);
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, next, prev]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((image, i) => (
          <Reveal key={image.src} delay={(i % 3) * 0.06}>
            <button
              type="button"
              onClick={() => setActiveIndex(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden border border-line bg-sand-200 text-left"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-900/80 to-transparent px-3 py-2.5 text-xs text-sand-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {image.caption}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-900/95 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label={closeLabel}
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-sand-100/30 text-sand-100 transition-colors hover:border-copper hover:text-copper-light"
          >
            ✕
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label={prevLabel}
            className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-sand-100/30 text-sand-100 transition-colors hover:border-copper hover:text-copper-light sm:flex"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={nextLabel}
            className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-sand-100/30 text-sand-100 transition-colors hover:border-copper hover:text-copper-light sm:flex"
          >
            →
          </button>

          <div className="relative flex h-full max-h-[80vh] w-full max-w-4xl flex-col items-center justify-center">
            <div className="relative aspect-[4/3] w-full max-h-[70vh]">
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <p className="mt-5 text-center text-sm text-sand-200/80">{images[activeIndex].caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
